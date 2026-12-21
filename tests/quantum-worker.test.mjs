import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const source = readFileSync(new URL("../public/quantum-worker.js", import.meta.url), "utf8");

function runWorker(candles, options = {}) {
  const messages = [];
  const context = {
    self: { postMessage: (message) => messages.push(message) },
    Float64Array,
    Math,
  };
  vm.runInNewContext(source, context);
  context.self.onmessage({ data: { id: 17, candles, simulations: 4_000, horizonSteps: 15, ...options } });
  assert.equal(messages.length, 1);
  return messages[0];
}

function makeCandles(count = 320) {
  let close = 42_000;
  return Array.from({ length: count }, (_, index) => {
    const change = Math.sin(index * 0.37) * 0.0013 + Math.cos(index * 0.113) * 0.0008 + 0.00004;
    const open = close;
    close *= Math.exp(change);
    return {
      time: 1_700_000_000_000 + index * 900_000,
      open,
      high: Math.max(open, close) * 1.0004,
      low: Math.min(open, close) * 0.9996,
      close,
      volume: 20 + index,
    };
  });
}

test("bootstrap forecast and indicators are computed from candles", () => {
  const { result, error } = runWorker(makeCandles());
  assert.equal(error, undefined);
  assert.equal(result.simulationCount, 4_000);
  assert.equal(result.horizonSteps, 15);
  assert.ok(Number.isFinite(result.currentPrice));
  assert.ok(Number.isFinite(result.indicators.rsi));
  assert.ok(result.indicators.rsi >= 0 && result.indicators.rsi <= 100);
  assert.ok(result.fan.length > 1);
  assert.ok(result.fan.every((point) => point.p10 <= point.p25 && point.p25 <= point.p50 && point.p50 <= point.p75 && point.p75 <= point.p90));
  assert.ok(result.low90 <= result.median && result.median <= result.high90);
  assert.ok(result.thresholds.every((item) => item.up >= 0 && item.up <= 100 && item.down >= 0 && item.down <= 100));
  assert.ok(result.analogs.count > 0 && result.analogs.count <= 20);
  assert.ok(result.analogs.upShare >= 0 && result.analogs.upShare <= 100);
  assert.match(result.method, /bootstrap/i);
});

test("the same candles and horizon produce reproducible simulation paths", () => {
  const candles = makeCandles();
  const first = runWorker(candles).result;
  const second = runWorker(candles).result;
  for (const key of ["upShare", "downShare", "median", "low90", "high90", "expectedReturnPercent", "fan", "thresholds"]) {
    assert.equal(JSON.stringify(second[key]), JSON.stringify(first[key]), `${key} should be seed-reproducible`);
  }
});

test("worker rejects inadequate candle history instead of inventing a forecast", () => {
  const message = runWorker(makeCandles(45));
  assert.match(message.error, /60 valid closes/);
  assert.equal(message.result, undefined);
});
