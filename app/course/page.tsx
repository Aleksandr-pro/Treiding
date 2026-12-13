import type { Metadata } from "next";
import Link from "next/link";
import { modules, totalLessons, siteConfig } from "@/lib/curriculum";
import LeadForm from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Программа курса",
  description:
    "Полная программа курса по трейдингу Осипова Александра: 8 модулей, уроки от базы до масштабирования депозита. Старт с $5.",
};

export default function CoursePage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Главная</Link>
            <span>/</span>
            <span>Программа курса</span>
          </div>
          <h1>Программа курса</h1>
          <p className="lead">
            {modules.length} модулей · {totalLessons} уроков · автор —{" "}
            {siteConfig.author}. Проходите уроки по порядку: каждый заканчивается
            заданием на графике. Теория → демо-практика → реальный счёт от $5.
          </p>
          <div className="progress-bar">
            <i style={{ width: "8%" }} />
          </div>
          <p style={{ color: "var(--muted)", fontSize: 13.5, marginTop: 8 }}>
            Начните с модуля 1 — освойте основы, прежде чем открывать сделки.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {modules.map((m) => (
              <div key={m.slug} className="module-card" style={{ cursor: "default" }}>
                <span className="module-num">{m.number}</span>
                <h3>
                  <Link href={`/course/${m.slug}`}>{m.title}</Link>
                </h3>
                <p>{m.description}</p>
                <ul className="module-lessons">
                  {m.lessons.map((l, i) => (
                    <li key={l.slug}>
                      <Link href={`/course/${m.slug}/${l.slug}`}>
                        {i + 1}. {l.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="cta" style={{ marginTop: 56 }} id="lead">
            <h2>Готовы начать?</h2>
            <p>
              Оставьте контакт — откроем доступ и пришлём план первых 30 дней.
              Стартовый депозит — от $5, обучение сейчас бесплатное.
            </p>
            <LeadForm />
          </div>
        </div>
      </section>
    </>
  );
}
