/* Research-only calculations for Quantum Market Engine. No trade instructions are generated. */
self.onmessage = (event) => {
  const { id, candles, simulations = 100_000, horizonSteps = 15 } = event.data;
  try {
    self.postMessage({ id, result: analyze(candles, simulations, horizonSteps) });
  } catch (error) {
    self.postMessage({ id, error: error instanceof Error ? error.message : "Calculation failed" });
  }
};

function analyze(candles, simulations, horizonSteps) {
  const closes = candles.map((candle) => Number(candle.close));
  if (closes.length < 60 || closes.some((price) => !Number.isFinite(price) || price <= 0)) {
    throw new Error("At least 60 valid closes are required");
  }

  const returns = [];
  for (let index = 1; index < closes.length; index += 1) {
    const change = Math.log(closes[index] / closes[index - 1]);
    if (Number.isFinite(change)) returns.push(change);
  }
  if (returns.length < 40) throw new Error("Not enough historical returns");

  const currentPrice = closes.at(-1);
  const horizon = Math.max(1, Math.min(60, horizonSteps));
  const observationSteps = [...new Set([1, 3, 5, 10, horizon].filter((step) => step <= horizon))].sort((a, b) => a - b);
  const samples = observationSteps.map(() => new Float64Array(simulations));
  const finalPrices = new Float64Array(simulations);
  const random = seededRandom(Number(candles.at(-1).time) ^ Math.round(currentPrice * 100));
  const blockLength = 4;
  let positiveCount = 0;

  for (let simulation = 0; simulation < simulations; simulation += 1) {
    let price = currentPrice;
    let blockStart = 0;
    let blockOffset = blockLength;
    let observationIndex = 0;

    for (let step = 1; step <= horizon; step += 1) {
      if (blockOffset >= blockLength) {
        blockStart = Math.floor(random() * Math.max(1, returns.length - blockLength + 1));
        blockOffset = 0;
      }
      price *= Math.exp(returns[blockStart + blockOffset]);
      blockOffset += 1;

      if (step === observationSteps[observationIndex]) {
        samples[observationIndex][simulation] = price;
        observationIndex += 1;
      }
    }

    finalPrices[simulation] = price;
    if (price > currentPrice) positiveCount += 1;
  }

  const fan = samples.map((values, index) => {
    values.sort();
    return {
      step: observationSteps[index],
      p10: quantile(values, 0.1),
      p25: quantile(values, 0.25),
      p50: quantile(values, 0.5),
      p75: quantile(values, 0.75),
      p90: quantile(values, 0.9),
    };
  });

  finalPrices.sort();
  const thresholds = [0.001, 0.003, 0.005, 0.01].map((threshold) => ({
    changePercent: threshold * 100,
    up: share(finalPrices, (price) => price >= currentPrice * (1 + threshold)),
    down: share(finalPrices, (price) => price <= currentPrice * (1 - threshold)),
  }));

  const recentReturns = returns.slice(-Math.min(100, returns.length));
  const recentVolatility = standardDeviation(recentReturns);
  const ema20 = ema(closes, 20);
  const ema50 = ema(closes, 50);
  const ema200 = ema(closes, 200);
  const rsi = calculateRsi(closes, 14);
  const macd = calculateMacd(closes);
  const directionEntropy = calculateDirectionEntropy(recentReturns);
  const analogs = findAnalogs(closes, returns, horizon, 20);
  const trendPercent = ((currentPrice / ema50.at(-1)) - 1) * 100;
  const volatilityRegime = compareVolatility(returns);

  return {
    simulationCount: simulations,
    horizonSteps: horizon,
    currentPrice,
    upShare: (positiveCount / simulations) * 100,
    downShare: 100 - (positiveCount / simulations) * 100,
    median: quantile(finalPrices, 0.5),
    low90: quantile(finalPrices, 0.05),
    high90: quantile(finalPrices, 0.95),
    expectedReturnPercent: (finalPrices.reduce((sum, price) => sum + price, 0) / simulations / currentPrice - 1) * 100,
    fan,
    thresholds,
    indicators: {
      rsi,
      macd,
      ema20: ema20.at(-1),
      ema50: ema50.at(-1),
      ema200: ema200.at(-1),
      trendPercent,
      directionEntropy,
      recentVolatilityPercent: recentVolatility * Math.sqrt(horizon) * 100,
      volatilityRegime,
    },
    analogs,
    method: "Исторический блочный bootstrap, длина блока 4",
    generatedAt: Date.now(),
  };
}

function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function quantile(sortedValues, probability) {
  const position = (sortedValues.length - 1) * probability;
  const lower = Math.floor(position);
  const upper = Math.ceil(position);
  const fraction = position - lower;
  return sortedValues[lower] * (1 - fraction) + sortedValues[upper] * fraction;
}

function share(sortedValues, predicate) {
  let count = 0;
  for (let index = 0; index < sortedValues.length; index += 1) {
    if (predicate(sortedValues[index])) count += 1;
  }
  return (count / sortedValues.length) * 100;
}

function standardDeviation(values) {
  if (values.length < 2) return 0;
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const variance = values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / (values.length - 1);
  return Math.sqrt(variance);
}

function ema(values, period) {
  const smoothing = 2 / (period + 1);
  let current = values[0];
  return values.map((value) => {
    current += (value - current) * smoothing;
    return current;
  });
}

function calculateRsi(values, period) {
  let gains = 0;
  let losses = 0;
  const start = Math.max(1, values.length - period);
  for (let index = start; index < values.length; index += 1) {
    const change = values[index] - values[index - 1];
    gains += Math.max(change, 0);
    losses += Math.max(-change, 0);
  }
  if (gains === 0 && losses === 0) return 50;
  if (losses === 0) return 100;
  return 100 - 100 / (1 + gains / losses);
}

function calculateMacd(values) {
  const fast = ema(values, 12);
  const slow = ema(values, 26);
  const line = fast.map((value, index) => value - slow[index]);
  const signal = ema(line, 9);
  const macdValue = line.at(-1);
  const signalValue = signal.at(-1);
  return { value: macdValue, signal: signalValue, histogram: macdValue - signalValue };
}

function calculateDirectionEntropy(values) {
  let down = 0;
  let flat = 0;
  let up = 0;
  const epsilon = standardDeviation(values) * 0.1;
  for (const value of values) {
    if (value > epsilon) up += 1;
    else if (value < -epsilon) down += 1;
    else flat += 1;
  }
  const count = values.length || 1;
  const entropy = [down, flat, up].reduce((sum, value) => {
    if (!value) return sum;
    const probability = value / count;
    return sum - probability * Math.log2(probability);
  }, 0);
  return entropy / Math.log2(3);
}

function compareVolatility(returns) {
  const recent = returns.slice(-50);
  const prior = returns.slice(-200, -50);
  if (recent.length < 20 || prior.length < 20) return "insufficient-history";
  const ratio = standardDeviation(recent) / Math.max(standardDeviation(prior), 1e-12);
  if (ratio > 1.5) return "expanding";
  if (ratio < 0.67) return "contracting";
  return "stable";
}

function findAnalogs(closes, returns, horizon, maxNeighbors) {
  const windowSize = 20;
  const targetStart = returns.length - windowSize;
  if (targetStart < windowSize + horizon) return { count: 0, nearestRmse: null, upShare: null, meanForwardPercent: null };

  const target = returns.slice(targetStart);
  const targetScale = Math.max(standardDeviation(target), 1e-12);
  const candidates = [];
  const lastSafeStart = targetStart - windowSize - horizon;

  for (let start = 0; start <= lastSafeStart; start += 1) {
    const segment = returns.slice(start, start + windowSize);
    const scale = Math.max(standardDeviation(segment), 1e-12);
    let squaredError = 0;
    for (let offset = 0; offset < windowSize; offset += 1) {
      const difference = segment[offset] / scale - target[offset] / targetScale;
      squaredError += difference * difference;
    }
    const rmse = Math.sqrt(squaredError / windowSize);
    const endPriceIndex = start + windowSize;
    const forwardIndex = endPriceIndex + horizon;
    if (forwardIndex >= closes.length) continue;
    const forwardPercent = (closes[forwardIndex] / closes[endPriceIndex] - 1) * 100;
    candidates.push({ start, rmse, forwardPercent });
  }

  candidates.sort((left, right) => left.rmse - right.rmse);
  const selected = [];
  for (const candidate of candidates) {
    if (selected.every((item) => Math.abs(item.start - candidate.start) >= windowSize)) {
      selected.push(candidate);
      if (selected.length >= maxNeighbors) break;
    }
  }
  if (!selected.length) return { count: 0, nearestRmse: null, upShare: null, meanForwardPercent: null };

  const upward = selected.filter((item) => item.forwardPercent > 0).length;
  const averageForward = selected.reduce((sum, item) => sum + item.forwardPercent, 0) / selected.length;
  return {
    count: selected.length,
    nearestRmse: selected[0].rmse,
    upShare: (upward / selected.length) * 100,
    meanForwardPercent: averageForward,
  };
}
