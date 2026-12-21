package com.vector.terminal.data

import android.content.Context
import com.vector.terminal.domain.Candle
import com.vector.terminal.domain.MarketInterval
import com.vector.terminal.domain.MarketSnapshot
import org.json.JSONArray
import java.net.HttpURLConnection
import java.net.URL

class MarketRepository(private val context: Context) {
    fun loadArchive(symbol: String, interval: MarketInterval): MarketSnapshot {
        val path = "market/${symbol}${interval.apiValue}.json"
        val json = context.assets.open(path).bufferedReader().use { it.readText() }
        val candles = parseCandles(JSONArray(json))
        return MarketSnapshot(symbol, interval.apiValue, candles, candles.lastOrNull()?.time ?: 0L, live = false)
    }

    fun loadLive(symbol: String, interval: MarketInterval): MarketSnapshot {
        require(symbol in SUPPORTED_ASSETS) { "Неизвестный актив" }
        val now = System.currentTimeMillis()
        val klines = getJson("https://data-api.binance.vision/api/v3/klines?symbol=${symbol}USDT&interval=${interval.apiValue}&limit=200&endTime=$now") as? JSONArray
            ?: error("Binance вернул некорректные свечи")
        require(klines.length() >= 190) { "Недостаточно данных Binance" }
        val candles = parseCandles(klines)

        val trades = getJson("https://data-api.binance.vision/api/v3/trades?symbol=${symbol}USDT&limit=1") as? JSONArray
            ?: error("Binance вернул некорректные сделки")
        require(trades.length() > 0) { "Нет свежих сделок Binance" }
        val tradeTime = trades.getJSONObject(0).optLong("time", 0L)
        require(kotlin.math.abs(tradeTime - now) <= 90_000L) { "Нет свежих данных Binance" }
        require(now <= candles.last().time + interval.minutes * 60_000L + 5_000L) { "Последняя свеча устарела" }

        return MarketSnapshot(symbol, interval.apiValue, candles, tradeTime, live = true)
    }

    private fun getJson(address: String): Any {
        val connection = URL(address).openConnection() as HttpURLConnection
        connection.requestMethod = "GET"
        connection.connectTimeout = 6_000
        connection.readTimeout = 6_000
        connection.setRequestProperty("Accept", "application/json")
        return try {
            val code = connection.responseCode
            val stream = if (code in 200..299) connection.inputStream else connection.errorStream
            val body = stream.bufferedReader().use { it.readText() }
            if (code !in 200..299) error("Binance HTTP $code")
            if (body.startsWith("[")) JSONArray(body) else org.json.JSONObject(body)
        } finally {
            connection.disconnect()
        }
    }

    private fun parseCandles(rows: JSONArray): List<Candle> = buildList {
        for (i in 0 until rows.length()) {
            val row = rows.optJSONArray(i) ?: continue
            if (row.length() < 6) continue
            add(
                Candle(
                    time = row.getLong(0),
                    open = row.getDouble(1),
                    high = row.getDouble(2),
                    low = row.getDouble(3),
                    close = row.getDouble(4),
                    volume = row.getDouble(5),
                ),
            )
        }
        require(size >= 50) { "В архиве недостаточно свечей" }
    }

    companion object {
        val SUPPORTED_ASSETS = setOf("BTC", "ETH", "SOL")
    }
}
