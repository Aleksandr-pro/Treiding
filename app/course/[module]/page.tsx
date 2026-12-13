import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { modules, getModule } from "@/lib/curriculum";

type Props = { params: Promise<{ module: string }> };

export function generateStaticParams() {
  return modules.map((m) => ({ module: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { module: slug } = await params;
  const mod = getModule(slug);
  if (!mod) return {};
  return {
    title: `Модуль ${mod.number}. ${mod.title}`,
    description: mod.description,
  };
}

export default async function ModulePage({ params }: Props) {
  const { module: slug } = await params;
  const mod = getModule(slug);
  if (!mod) notFound();

  const prev = modules.find((m) => m.number === mod.number - 1);
  const next = modules.find((m) => m.number === mod.number + 1);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Главная</Link>
            <span>/</span>
            <Link href="/course">Курс</Link>
            <span>/</span>
            <span>Модуль {mod.number}</span>
          </div>
          <h1>
            Модуль {mod.number}. {mod.title}
          </h1>
          <p className="lead">{mod.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 860 }}>
          <ul className="lesson-list">
            {mod.lessons.map((l, i) => (
              <li key={l.slug}>
                <Link href={`/course/${mod.slug}/${l.slug}`} className="lesson-row">
                  <span className="idx">{i + 1}</span>
                  <span>
                    <b>{l.title}</b>
                    <span>{l.summary}</span>
                  </span>
                  <span className="arrow">→</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="lesson-nav">
            {prev ? (
              <Link href={`/course/${prev.slug}`} className="prev">
                <small>← Модуль {prev.number}</small>
                {prev.title}
              </Link>
            ) : (
              <Link href="/course" className="prev">
                <small>←</small>
                Вся программа
              </Link>
            )}
            {next ? (
              <Link href={`/course/${next.slug}`} className="next">
                <small>Модуль {next.number} →</small>
                {next.title}
              </Link>
            ) : (
              <Link href="/course" className="next">
                <small>Курс пройден →</small>
                Вернуться к программе
              </Link>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
