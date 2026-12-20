package com.vector.terminal

import android.content.Intent
import android.net.Uri
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.safeDrawing
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.defaultMinSize
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.runtime.produceState
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.vector.terminal.data.MarketRepository
import com.vector.terminal.domain.Analysis
import com.vector.terminal.domain.AnalysisLog
import com.vector.terminal.domain.Analytics
import com.vector.terminal.domain.Candle
import com.vector.terminal.domain.MarketInterval
import com.vector.terminal.domain.MarketSnapshot
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.TimeZone
import kotlin.math.abs

private val Blue = Color(0xFF2868F5)
private val PaleBlue = Color(0xFFEAF1FF)
private val Green = Color(0xFF0BA982)
private val Red = Color(0xFFEA596B)
private val Ink = Color(0xFF17233B)
private val Muted = Color(0xFF7B879D)
private val CanvasBg = Color(0xFFF3F6FB)
private val Border = Color(0xFFE7EBF2)
private val ALLOWED_STEPS = setOf(12, 24, 48)
private val ALLOWED_POLL_SECONDS = setOf(3, 5, 10, 30)
private const val OLYMPTRADE_URL = "https://olymptrade.com/"

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            MaterialTheme(colorScheme = lightColorScheme(primary = Blue, background = CanvasBg, surface = Color.White)) {
                VectorApp()
            }
        }
    }
}

@Composable
private fun VectorApp() {
    val context = androidx.compose.ui.platform.LocalContext.current
    val repository = remember { MarketRepository(context.applicationContext) }
    val preferences = remember { context.getSharedPreferences("vector.preferences", 0) }
    var symbol by rememberSaveable { mutableStateOf(preferences.getString("symbol", "BTC") ?: "BTC") }
    var intervalName by rememberSaveable { mutableStateOf(preferences.getString("interval", "15m") ?: "15m") }
    var steps by rememberSaveable {
        mutableIntStateOf(preferences.getInt("steps", 24).takeIf { it in ALLOWED_STEPS } ?: 24)
    }
    var pollSeconds by rememberSaveable {
        mutableIntStateOf(preferences.getInt("pollSeconds", 5).takeIf { it in ALLOWED_POLL_SECONDS } ?: 5)
    }
    var candles by rememberSaveable { mutableStateOf(false) }
    var autoAnalysis by rememberSaveable { mutableStateOf(false) }
    var dialog by rememberSaveable { mutableStateOf("") }
    var refreshKey by remember { mutableIntStateOf(0) }
    var snapshot by remember { mutableStateOf<MarketSnapshot?>(null) }
    var loading by remember { mutableStateOf(true) }
    var error by remember { mutableStateOf<String?>(null) }
    var logs by remember { mutableStateOf(readLogs(preferences.getString("history", "[]") ?: "[]")) }
    var platformOpenError by remember { mutableStateOf(false) }

    val interval = MarketInterval.entries.firstOrNull { it.apiValue == intervalName } ?: MarketInterval.FIFTEEN_MINUTES
    val isLive = snapshot?.live == true && error == null && !loading
    val currentSnapshot by rememberUpdatedState(snapshot)
    val currentIsLive by rememberUpdatedState(isLive)

    LaunchedEffect(symbol, interval, pollSeconds, refreshKey) {
        loading = true
        error = null
        val archived = runCatching { withContext(Dispatchers.IO) { repository.loadArchive(symbol, interval) } }.getOrNull()
        if (archived != null) snapshot = archived
        while (isActive) {
            try {
                snapshot = withContext(Dispatchers.IO) { repository.loadLive(symbol, interval) }
                error = null
            } catch (exception: Exception) {
                error = exception.message ?: "Нет свежих котировок"
                if (snapshot?.symbol != symbol || snapshot?.interval != interval.apiValue) snapshot = archived
            } finally {
                loading = false
            }
            delay(pollSeconds * 1_000L)
        }
    }

    LaunchedEffect(autoAnalysis, symbol, interval, steps) {
        if (autoAnalysis) {
            while (isActive) {
                delay(60_000L)
                val current = currentSnapshot?.takeIf { it.live && currentIsLive } ?: continue
                val result = runCatching { withContext(Dispatchers.Default) { Analytics.calculate(current.candles, steps) } }.getOrNull() ?: continue
                val entry = AnalysisLog(System.currentTimeMillis(), symbol, interval.apiValue, result.price, result.upProbability, steps)
                logs = (listOf(entry) + logs).take(100)
                preferences.edit().putString("history", writeLogs(logs)).apply()
            }
        }
    }

    val analysis by produceState<Analysis?>(initialValue = null, snapshot, steps) {
        val source = snapshot
        value = if (source == null || source.candles.size < 50) null else {
            withContext(Dispatchers.Default) { runCatching { Analytics.calculate(source.candles, steps) }.getOrNull() }
        }
    }

    Column(
        modifier = Modifier.fillMaxSize().background(CanvasBg).windowInsetsPadding(WindowInsets.safeDrawing),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        Header(
            live = isLive,
            loading = loading,
            onHistory = { dialog = "history" },
            onSettings = { dialog = "settings" },
            onRefresh = { refreshKey++ },
        )
        LazyColumn(
            modifier = Modifier.weight(1f),
            contentPadding = androidx.compose.foundation.layout.PaddingValues(start = 16.dp, end = 16.dp, bottom = 24.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            item {
                Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween, modifier = Modifier.fillMaxWidth()) {
                    Column {
                        Text("Торговый терминал", fontSize = 23.sp, fontWeight = FontWeight.Bold, color = Ink)
                        Text("Рыночная аналитика", fontSize = 13.sp, color = Muted)
                    }
                    Button(
                        onClick = { autoAnalysis = !autoAnalysis },
                        colors = ButtonDefaults.buttonColors(containerColor = if (autoAnalysis) Red else Blue),
                        shape = RoundedCornerShape(12.dp),
                    ) { Text(if (autoAnalysis) "■ Стоп" else "▶ Автоанализ", fontSize = 12.sp, fontWeight = FontWeight.SemiBold) }
                }
            }
            item {
                SectionCard {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween, modifier = Modifier.fillMaxWidth()) {
                        Text("Актив", color = Muted, fontSize = 12.sp)
                        val sourceLabel = when {
                            isLive -> "● Binance Spot · онлайн"
                            snapshot?.live == true -> "● Кэш Binance · нет связи"
                            else -> "● Архив котировок"
                        }
                        Text(sourceLabel, color = if (isLive) Green else Muted, fontSize = 11.sp)
                    }
                    Spacer(Modifier.height(8.dp))
                    ChoiceRow(options = listOf("BTC", "ETH", "SOL"), selected = symbol, onSelect = {
                        symbol = it
                        preferences.edit().putString("symbol", it).apply()
                    })
                    Spacer(Modifier.height(10.dp))
                    ChoiceRow(options = MarketInterval.entries.map { it.label }, selected = interval.label, onSelect = { label ->
                        val selected = MarketInterval.entries.first { it.label == label }
                        intervalName = selected.apiValue
                        preferences.edit().putString("interval", selected.apiValue).apply()
                    })
                    Spacer(Modifier.height(16.dp))
                    Row(verticalAlignment = Alignment.Bottom, horizontalArrangement = Arrangement.SpaceBetween, modifier = Modifier.fillMaxWidth()) {
                        Text(analysis?.let { formatPrice(it.price) } ?: "—", fontSize = 29.sp, fontWeight = FontWeight.Bold, color = Ink)
                        analysis?.let {
                            Pill("${if (it.changePercent >= 0) "+" else ""}${formatPercent(it.changePercent)}", if (it.changePercent >= 0) Green else Red)
                        }
                    }
                    Spacer(Modifier.height(12.dp))
                    snapshot?.let { MarketChart(it.candles, candles, Modifier.fillMaxWidth().height(206.dp)) }
                    Spacer(Modifier.height(10.dp))
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween, modifier = Modifier.fillMaxWidth()) {
                        Text("${if (candles) "Свечи" else "Линия"} · ${snapshot?.let { utcTime(it.updatedAt) } ?: "Загрузка"} UTC", color = Muted, fontSize = 11.sp)
                        TextButton(onClick = { candles = !candles }) { Text(if (candles) "Линия" else "Свечи") }
                    }
                    if (!isLive) {
                        val fallbackMessage = when {
                            loading -> "Подключение к Binance…"
                            snapshot?.live == true -> "Показан последний кэш Binance. ${error ?: "Нет свежих данных"}"
                            else -> "Показан встроенный архив. ${error ?: "Нет свежих данных"}"
                        }
                        Text(fallbackMessage, color = Muted, fontSize = 11.sp)
                    }
                }
            }
            item {
                SectionCard {
                    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween, modifier = Modifier.fillMaxWidth()) {
                        Text("Монте-Карло", fontSize = 17.sp, fontWeight = FontWeight.Bold, color = Ink)
                        Text("10 000 расчётов", color = Muted, fontSize = 11.sp)
                    }
                    Spacer(Modifier.height(16.dp))
                    analysis?.let { result ->
                        val down = 100.0 - result.upProbability
                        Row(horizontalArrangement = Arrangement.SpaceBetween, modifier = Modifier.fillMaxWidth()) {
                            Probability("Рост", result.upProbability, Green)
                            Probability("Снижение", down, Red)
                        }
                        Spacer(Modifier.height(9.dp))
                        Box(Modifier.fillMaxWidth().height(8.dp).clip(CircleShape).background(Color(0xFFF6DDE1))) {
                            Box(Modifier.fillMaxWidth((result.upProbability / 100.0).toFloat()).height(8.dp).clip(CircleShape).background(Green))
                        }
                        Spacer(Modifier.height(14.dp))
                        Text("Центральные 90% расчётных цен", color = Muted, fontSize = 12.sp)
                        Spacer(Modifier.height(4.dp))
                        Text("${formatPrice(result.low)} – ${formatPrice(result.high)} USDT", color = Ink, fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
                        Text("Медиана ${formatPrice(result.median)} · горизонт ${steps * interval.minutes} мин", color = Muted, fontSize = 11.sp)
                        TextButton(onClick = { dialog = "details" }, modifier = Modifier.align(Alignment.End)) { Text("Метод расчёта") }
                    } ?: Text("Вычисляем модель…", color = Muted)
                }
            }
            item {
                SectionCard {
                    Text("Технические индикаторы", fontSize = 17.sp, fontWeight = FontWeight.Bold, color = Ink)
                    Spacer(Modifier.height(4.dp))
                    analysis?.indicators?.forEach { indicator ->
                        IndicatorRow(indicator.name, indicator.value, indicator.label, indicator.direction, symbol)
                    } ?: Text("Ожидание данных…", color = Muted, fontSize = 12.sp)
                }
            }
            item {
                SectionCard {
                    Text("Подключения", fontSize = 17.sp, fontWeight = FontWeight.Bold, color = Ink)
                    Spacer(Modifier.height(8.dp))
                    ConnectionRow(
                        "Binance Spot",
                        when {
                            isLive -> "Котировки онлайн"
                            snapshot?.live == true -> "Последний кэш · нет связи"
                            else -> "Архив / нет сети"
                        },
                        isLive,
                    )
                    ConnectionRow("Olymptrade", "Ручное исполнение · Vector не подключён к счёту", false)
                    Text(
                        "Vector не запрашивает пароль и не размещает сделки. Аналитика — только справочная: направление, сумма и срок выбираются и подтверждаются вручную на платформе.",
                        color = Muted,
                        fontSize = 11.sp,
                    )
                    Button(
                        onClick = {
                            platformOpenError = runCatching {
                                context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(OLYMPTRADE_URL)))
                            }.isFailure
                        },
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(12.dp),
                    ) {
                        Text("Открыть Olymptrade")
                    }
                    if (platformOpenError) {
                        Text("Не удалось открыть платформу. Проверьте подключение и наличие браузера.", color = Red, fontSize = 11.sp)
                    }
                }
            }
            item {
                Text("Vector · аналитический режим. Сделки не совершаются. Симуляции не гарантируют доход.", color = Muted, fontSize = 11.sp, modifier = Modifier.padding(horizontal = 4.dp, vertical = 4.dp))
            }
        }
    }

    when (dialog) {
        "settings" -> SettingsDialog(steps, pollSeconds, onSteps = {
            steps = it
            preferences.edit().putInt("steps", it).apply()
        }, onPoll = {
            pollSeconds = it
            preferences.edit().putInt("pollSeconds", it).apply()
        }, onClose = { dialog = "" })
        "history" -> HistoryDialog(logs, onClear = {
            logs = emptyList()
            preferences.edit().putString("history", "[]").apply()
        }, onClose = { dialog = "" })
        "details" -> AnalysisDialog(analysis, interval, steps, onClose = { dialog = "" })
    }
}

@Composable
private fun Header(live: Boolean, loading: Boolean, onHistory: () -> Unit, onSettings: () -> Unit, onRefresh: () -> Unit) {
    Surface(color = Color.White, shadowElevation = 2.dp) {
        Row(
            modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 11.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween,
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(Modifier.size(34.dp).clip(RoundedCornerShape(10.dp)).background(Blue), contentAlignment = Alignment.Center) {
                    Text("V", color = Color.White, fontSize = 20.sp, fontWeight = FontWeight.Black)
                }
                Spacer(Modifier.width(8.dp))
                Text("Vector", color = Ink, fontSize = 20.sp, fontWeight = FontWeight.Bold)
            }
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(2.dp)) {
                Text(if (live) "LIVE" else "DEMO", color = if (live) Green else Muted, fontSize = 9.sp, fontWeight = FontWeight.Bold)
                TextButton(onClick = onRefresh) { Text(if (loading) "…" else "↻", fontSize = 19.sp) }
                TextButton(onClick = onHistory) { Text("Журнал", fontSize = 11.sp) }
                TextButton(onClick = onSettings) { Text("⚙", fontSize = 16.sp) }
            }
        }
    }
}

@Composable
private fun SectionCard(content: @Composable ColumnScope.() -> Unit) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        shape = RoundedCornerShape(18.dp),
        border = androidx.compose.foundation.BorderStroke(1.dp, Border),
        elevation = CardDefaults.cardElevation(defaultElevation = 0.dp),
    ) {
        Column(Modifier.fillMaxWidth().padding(16.dp), content = content)
    }
}

@Composable
private fun ChoiceRow(options: List<String>, selected: String, onSelect: (String) -> Unit) {
    Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(7.dp)) {
        options.forEach { option ->
            val isSelected = option == selected
            Surface(
                modifier = Modifier.defaultMinSize(minHeight = 34.dp).clip(RoundedCornerShape(10.dp)).clickable { onSelect(option) },
                color = if (isSelected) PaleBlue else CanvasBg,
                shape = RoundedCornerShape(10.dp),
            ) {
                Box(Modifier.padding(horizontal = 14.dp, vertical = 8.dp), contentAlignment = Alignment.Center) {
                    Text(option, color = if (isSelected) Blue else Muted, fontSize = 12.sp, fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium)
                }
            }
        }
    }
}

@Composable
private fun MarketChart(candles: List<Candle>, showCandles: Boolean, modifier: Modifier = Modifier) {
    val visible = candles.takeLast(if (showCandles) 72 else 160)
    if (visible.size < 2) return
    val low = visible.minOf { it.low }
    val high = visible.maxOf { it.high }
    val range = (high - low).takeIf { it > 0.0 } ?: 1.0
    val first = visible.first()
    val last = visible.last()
    val direction = if (last.close >= first.open) "рост" else "снижение"
    val chartDescription = "График ${visible.size} свечей: $direction. Диапазон ${formatPrice(low)}–${formatPrice(high)} USDT. Последняя свеча: открытие ${formatPrice(last.open)}, максимум ${formatPrice(last.high)}, минимум ${formatPrice(last.low)}, закрытие ${formatPrice(last.close)} USDT."
    Canvas(modifier.clip(RoundedCornerShape(10.dp)).background(Color(0xFFFAFBFD)).semantics { contentDescription = chartDescription }) {
        val top = size.height * 0.08f
        val bottom = size.height * 0.90f
        val left = size.width * 0.04f
        val right = size.width * 0.97f
        val chartHeight = bottom - top
        val chartWidth = right - left
        fun y(value: Double) = bottom - ((value - low) / range).toFloat() * chartHeight

        repeat(5) { index ->
            val gy = top + chartHeight * index / 4f
            drawLine(Border, Offset(left, gy), Offset(right, gy), strokeWidth = 1.dp.toPx())
        }
        val linePath = Path()
        visible.forEachIndexed { index, candle ->
            val x = left + chartWidth * index / (visible.size - 1).toFloat()
            val cy = y(candle.close)
            if (index == 0) linePath.moveTo(x, cy) else linePath.lineTo(x, cy)
            if (showCandles) {
                val color = if (candle.close >= candle.open) Green else Red
                drawLine(color, Offset(x, y(candle.high)), Offset(x, y(candle.low)), strokeWidth = 1.2.dp.toPx())
                val bodyTop = minOf(y(candle.open), y(candle.close))
                val bodyHeight = abs(y(candle.open) - y(candle.close)).coerceAtLeast(2.dp.toPx())
                drawRect(color, Offset(x - 2.2.dp.toPx(), bodyTop), androidx.compose.ui.geometry.Size(4.4.dp.toPx(), bodyHeight))
            }
        }
        if (!showCandles) drawPath(linePath, Blue, style = Stroke(width = 2.dp.toPx(), cap = StrokeCap.Round))
        val lastY = y(visible.last().close)
        drawLine(Blue.copy(alpha = 0.35f), Offset(left, lastY), Offset(right, lastY), strokeWidth = 1.dp.toPx())
        drawCircle(Blue, radius = 3.dp.toPx(), center = Offset(right, lastY))
    }
}

@Composable
private fun Probability(label: String, value: Double, color: Color) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Text("● ", color = color, fontSize = 12.sp)
        Text("$label  ", color = Muted, fontSize = 12.sp)
        Text("${formatPercent(value)}%", color = Ink, fontSize = 14.sp, fontWeight = FontWeight.Bold)
    }
}

@Composable
private fun Pill(text: String, color: Color) {
    Surface(color = color.copy(alpha = 0.10f), shape = RoundedCornerShape(20.dp)) {
        Text(text, color = color, modifier = Modifier.padding(horizontal = 10.dp, vertical = 5.dp), fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
    }
}

@Composable
private fun IndicatorRow(name: String, value: Double, label: String, direction: Int, symbol: String) {
    val color = when {
        direction > 0 -> Green
        direction < 0 -> Red
        else -> Blue
    }
    Row(
        modifier = Modifier.fillMaxWidth().padding(vertical = 11.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.SpaceBetween,
    ) {
        Column(Modifier.weight(1f)) {
            Text(name, fontSize = 13.sp, color = Ink, fontWeight = FontWeight.SemiBold)
            Text(label, fontSize = 11.sp, color = color)
        }
        Text(formatPrice(value, if (symbol == "SOL") 3 else 2), color = Ink, fontSize = 13.sp, fontWeight = FontWeight.Bold)
    }
    androidx.compose.material3.HorizontalDivider(color = Border, thickness = 1.dp)
}

@Composable
private fun ConnectionRow(name: String, detail: String, online: Boolean) {
    Row(Modifier.fillMaxWidth().padding(vertical = 9.dp), verticalAlignment = Alignment.CenterVertically) {
        Box(Modifier.size(9.dp).clip(CircleShape).background(if (online) Green else Muted.copy(alpha = 0.6f)))
        Spacer(Modifier.width(10.dp))
        Column {
            Text(name, color = Ink, fontSize = 13.sp, fontWeight = FontWeight.SemiBold)
            Text(detail, color = Muted, fontSize = 11.sp)
        }
    }
}

@Composable
private fun SettingsDialog(steps: Int, pollSeconds: Int, onSteps: (Int) -> Unit, onPoll: (Int) -> Unit, onClose: () -> Unit) {
    AlertDialog(
        onDismissRequest = onClose,
        title = { Text("Настройки анализа") },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                Text("Свечей в прогнозе", color = Muted, fontSize = 13.sp)
                ChoiceRow(listOf("12", "24", "48"), steps.toString()) { onSteps(it.toInt()) }
                Text("Частота обновления", color = Muted, fontSize = 13.sp)
                ChoiceRow(listOf("3", "5", "10", "30"), pollSeconds.toString()) { onPoll(it.toInt()) }
                Text("Параметры сохраняются на этом устройстве.", color = Muted, fontSize = 11.sp)
            }
        },
        confirmButton = { TextButton(onClick = onClose) { Text("Готово") } },
    )
}

@Composable
private fun HistoryDialog(logs: List<AnalysisLog>, onClear: () -> Unit, onClose: () -> Unit) {
    AlertDialog(
        onDismissRequest = onClose,
        title = { Text("История анализа") },
        text = {
            if (logs.isEmpty()) Text("Записей пока нет. Запустите автоанализ — он добавляет результат примерно раз в минуту, пока приложение открыто.", color = Muted)
            else LazyColumn(Modifier.height(300.dp)) {
                items(logs) { entry ->
                    Column(Modifier.fillMaxWidth().padding(vertical = 8.dp)) {
                        Text("${entry.symbol}/USDT · ${entry.interval} · ${formatPrice(entry.price)}", fontWeight = FontWeight.SemiBold, fontSize = 13.sp, color = Ink)
                        Text("${utcDateTime(entry.time)} · ${entry.steps} свечей · рост ${formatPercent(entry.upPercent)}%", color = Muted, fontSize = 11.sp)
                    }
                    androidx.compose.material3.HorizontalDivider(color = Border)
                }
            }
        },
        confirmButton = { TextButton(onClick = onClose) { Text("Закрыть") } },
        dismissButton = { if (logs.isNotEmpty()) TextButton(onClick = onClear) { Text("Очистить") } },
    )
}

@Composable
private fun AnalysisDialog(analysis: Analysis?, interval: MarketInterval, steps: Int, onClose: () -> Unit) {
    AlertDialog(
        onDismissRequest = onClose,
        title = { Text("Симуляции Монте-Карло") },
        text = {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Text("${analysis?.let { formatPercent(it.upProbability) } ?: "—"}% рассчитанных траекторий завершились выше начальной цены.", color = Ink)
                Text("Используются 10 000 траекторий и случайная выборка логарифмических доходностей из прошлых свечей. Горизонт: ${steps * interval.minutes} минут.", color = Muted, fontSize = 13.sp)
                Text("Модель не учитывает новости, комиссии и зависимость соседних движений. Результат симуляции не является вероятностью прибыли или гарантией дохода.", color = Muted, fontSize = 12.sp)
            }
        },
        confirmButton = { TextButton(onClick = onClose) { Text("Понятно") } },
    )
}

private fun formatPrice(value: Double, decimals: Int = 2): String = String.format(Locale.US, "%,.${decimals}f", value)
private fun formatPercent(value: Double): String = String.format(Locale.US, "%.1f", value)
private fun utcTime(value: Long): String = SimpleDateFormat("HH:mm:ss", Locale.US).apply { timeZone = TimeZone.getTimeZone("UTC") }.format(Date(value))
private fun utcDateTime(value: Long): String = SimpleDateFormat("yyyy-MM-dd HH:mm 'UTC'", Locale.US).apply { timeZone = TimeZone.getTimeZone("UTC") }.format(Date(value))
private fun Boolean?.orFalse() = this ?: false

private fun readLogs(raw: String): List<AnalysisLog> = runCatching {
    val array = JSONArray(raw)
    List(array.length()) { index ->
        val row = array.getJSONObject(index)
        AnalysisLog(row.getLong("time"), row.getString("symbol"), row.getString("interval"), row.getDouble("price"), row.getDouble("upPercent"), row.getInt("steps"))
    }
}.getOrDefault(emptyList())

private fun writeLogs(logs: List<AnalysisLog>): String = JSONArray().apply {
    logs.forEach { entry ->
        put(JSONObject().apply {
            put("time", entry.time)
            put("symbol", entry.symbol)
            put("interval", entry.interval)
            put("price", entry.price)
            put("upPercent", entry.upPercent)
            put("steps", entry.steps)
        })
    }
}.toString()
