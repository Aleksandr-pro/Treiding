# Terminal screen override — native Android

This is a native Kotlin + Jetpack Compose port of the existing Vector prototype, so the existing product identity and working screen take precedence over the generic web-oriented MASTER defaults.

- **Palette:** retain the prototype palette from `android/app/src/main/java/com/vector/terminal/MainActivity.kt`: primary blue `#2868F5`, pale background `#F3F6FB`, white cards, ink `#17233B`, muted `#7B879D`, bullish `#0BA982`, bearish `#EA596B`. Keep green/red meanings paired with text and accessible descriptions; never rely on color alone.
- **Type:** use Android/Material 3 system typography for now. Do not fetch Google Fonts at runtime; the app must remain readable offline and this is a port, not a branding redesign.
- **Layout:** compact, scan-friendly single-column mobile dashboard, one vertical scrolling container, cards ordered as instrument/chart → Monte Carlo → indicators → connections.
- **Chart:** native Canvas is appropriate for the compact realtime plot. Preserve line/candlestick switch. Expose a spoken summary with last OHLC values and range so the chart is not color-only.
- **Interaction:** keep controls touch-sized, text-labelled and responsive; visible state distinguishes live Binance data from bundled archive snapshots. Never label archive data as live.
- **Scope:** analytics only in this release; make no broker connection or order-placement implication.

Use this page override for the terminal screen; it intentionally adapts the generated generic design tokens to the source prototype and the native/offline requirement.
