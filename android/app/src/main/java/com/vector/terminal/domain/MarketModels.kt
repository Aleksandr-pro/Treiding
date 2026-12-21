package com.vector.terminal.domain

data class Candle(
    val time: Long,
    val open: Double,
    val high: Double,
    val low: Double,
    val close: Double,
    val volume: Double,
)

data class MarketSnapshot(
    val symbol: String,
    val interval: String,
    val candles: List<Candle>,
    val updatedAt: Long,
    val live: Boolean,
)

data class Indicator(
    val name: String,
    val value: Double,
    val label: String,
    val direction: Int,
)

data class Analysis(
    val price: Double,
    val changePercent: Double,
    val upProbability: Double,
    val low: Double,
    val median: Double,
    val high: Double,
    val mean: Double,
    val indicators: List<Indicator>,
)

data class AnalysisLog(
    val time: Long,
    val symbol: String,
    val interval: String,
    val price: Double,
    val upPercent: Double,
    val steps: Int,
)

enum class MarketInterval(val apiValue: String, val label: String, val minutes: Int) {
    ONE_MINUTE("1m", "1м", 1),
    FIVE_MINUTES("5m", "5м", 5),
    FIFTEEN_MINUTES("15m", "15м", 15),
    ONE_HOUR("1h", "1ч", 60),
}
