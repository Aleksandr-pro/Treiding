# Vector Android

Native Android port of the Vector terminal prototype from `treidingsoft.zip`.
Built with Kotlin and Jetpack Compose; this is not a WebView wrapper.

## Current port scope

- Native dashboard layout, asset/timeframe selection and line/candlestick chart.
- RSI, MACD and EMA indicators plus the prototype's 10,000-path Monte Carlo calculation.
- Public Binance Spot candles/trades (no API key); bundled historical snapshots are used offline.
- Local preferences and analysis history; optional on-device auto-analysis logging.
- Olymptrade is an external manual handoff only: Vector opens the official site, does not request/store login data, connect an account, choose order parameters, or place trades. No public broker API or supported order channel is implemented.

The bundled JSON snapshots are the prototype's original files. They may be old; the UI labels them as archived rather than live.

## Build

Open this `android/` directory in Android Studio with JDK 17 and Android SDK 35 installed, then build the `app` debug variant. Or, with Gradle installed:

```sh
gradle :app:assembleDebug
```

The APK is generated at `app/build/outputs/apk/debug/app-debug.apk`.

This workspace does not currently have Java/Android SDK installed, so APK generation cannot be run locally here. The GitHub Actions workflow at `.github/workflows/vector-android.yml` installs JDK 17, Gradle 8.10.2, and Android SDK 35, then builds and publishes the debug APK as the `vector-debug-apk` workflow artifact. It runs for Android-project changes, pull requests, and manual dispatch.
