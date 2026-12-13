import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/curriculum";

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — курс по трейдингу от Осипова Александра`,
    template: `%s — ${siteConfig.name}`,
  },
  description:
    "Полный курс по трейдингу от Осипова Александра: риск-менеджмент, технический анализ, торговые системы и психология. Старт с минимального депозита от $5. Сейчас бесплатно.",
  keywords: [
    "курс по трейдингу",
    "трейдинг с нуля",
    "Осипов Александр",
    "торговля на форекс",
    "обучение трейдингу",
    "депозит от 5 долларов",
  ],
  openGraph: {
    title: `${siteConfig.name} — курс по трейдингу от Осипова Александра`,
    description:
      "Полный курс: от первого $5 до устойчивой торговли. Риск-менеджмент, анализ, системы, психология.",
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
