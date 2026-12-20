package com.vector.terminal.domain

import kotlin.math.exp
import kotlin.math.ln
import kotlin.math.roundToInt
import kotlin.random.Random

object Analytics {
    fun calculate(candles: List<Candle>, steps: Int): Analysis {
        require(candles.size >= 50) { "Для анализа нужно не менее 50 свечей" }
        val closes = candles.map(Candle::close)
        val price = closes.last()
        val history = closes.dropLast(1)
        val returns = history.zipWithNext { previous, next -> ln(next / previous) }
        val random = Random(candles.first().time / 1_000L + (price * 100).roundToInt())
        val endings = DoubleArray(SIMULATION_COUNT)

        for (simulation in endings.indices) {
            var value = price
            repeat(steps.coerceIn(1, 300)) {
                val sample = returns[random.nextInt(returns.size)]
                value *= exp(sample)
            }
            endings[simulation] = value
        }
        endings.sort()

        val fast = ema(closes, 12)
        val slow = ema(closes, 26)
        val macd = fast.indices.map { fast[it] - slow[it] }
        val signal = ema(macd, 9)
        val trend = ema(closes, 50)
        val rsi = rsi(closes, 14)
        val macdValue = macd.last()
        val signalValue = signal.last()
        val trendValue = trend.last()

        val changeBase = closes[(closes.size - 160).coerceAtLeast(0)]
        val change = if (changeBase == 0.0) 0.0 else (price / changeBase - 1.0) * 100.0
        val upCount = endings.count { it > price }

        return Analysis(
            price = price,
            changePercent = change,
            upProbability = upCount * 100.0 / SIMULATION_COUNT,
            low = endings[SIMULATION_COUNT / 20],
            median = endings[SIMULATION_COUNT / 2],
            high = endings[SIMULATION_COUNT * 19 / 20],
            mean = endings.average(),
            indicators = listOf(
                Indicator(
                    name = "RSI (14)",
                    value = rsi,
                    label = when {
                        rsi > 70.0 -> "Перекупленность"
                        rsi < 30.0 -> "Перепроданность"
                        else -> "Нейтрально"
                    },
                    direction = when {
                        rsi > 70.0 -> -1
                        rsi < 30.0 -> 1
                        else -> 0
                    },
                ),
                Indicator(
                    name = "MACD (12, 26, 9)",
                    value = macdValue,
                    label = if (macdValue > signalValue) "Рост" else "Снижение",
                    direction = if (macdValue > signalValue) 1 else -1,
                ),
                Indicator(
                    name = "EMA (50)",
                    value = trendValue,
                    label = if (price > trendValue) "Выше EMA" else "Ниже EMA",
                    direction = if (price > trendValue) 1 else -1,
                ),
            ),
        )
    }

    private fun ema(values: List<Double>, period: Int): List<Double> {
        if (values.isEmpty()) return emptyList()
        val factor = 2.0 / (period + 1.0)
        var current = values.first()
        return values.map { value ->
            current += (value - current) * factor
            current
        }
    }

    private fun rsi(values: List<Double>, period: Int): Double {
        val start = (values.size - period).coerceAtLeast(1)
        var gains = 0.0
        var moves = 0.0
        for (index in start until values.size) {
            val delta = values[index] - values[index - 1]
            gains += delta.coerceAtLeast(0.0)
            moves += kotlin.math.abs(delta)
        }
        return 100.0 * gains / moves.coerceAtLeast(1e-12)
    }

    private const val SIMULATION_COUNT = 10_000
}
