import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { modules, getModule, getLesson } from "@/lib/curriculum";
import Prose from "@/components/Prose";

type Props = { params: Promise<{ module: string; lesson: string }> };

export function generateStaticParams() {
  return modules.flatMap((m) =>
    m.lessons.map((l) => ({ module: m.slug, lesson: l.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { module: mSlug, lesson: lSlug } = await params;
  const lesson = getLesson(mSlug, lSlug);
  if (!lesson) return {};
  return { title: lesson.title, description: lesson.summary };
}

export default async function LessonPage({ params }: Props) {
  const { module: mSlug, lesson: lSlug } = await params;
  const mod = getModule(mSlug);
  const lesson = getLesson(mSlug, lSlug);
  if (!mod || !lesson) notFound();

  const idx = mod.lessons.findIndex((l) => l.slug === lSlug);
  const prev = idx > 0 ? mod.lessons[idx - 1] : null;
  const next = idx < mod.lessons.length - 1 ? mod.lessons[idx + 1] : null;
  const nextModule = modules.find((m) => m.number === mod.number + 1);

  const progress = Math.round(
    ((idx + 1) / mod.lessons.length) * 100
  );

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link href="/">Главная</Link>
            <span>/</span>
            <Link href="/course">Курс</Link>
            <span>/</span>
            <Link href={`/course/${mod.slug}`}>Модуль {mod.number}</Link>
            <span>/</span>
            <span>{lesson.title}</span>
          </div>
          <div style={{ maxWidth: 780 }}>
            <div className="progress-bar">
              <i style={{ width: `${progress}%` }} />
            </div>
            <p
              style={{
                color: "var(--muted)",
                fontSize: 13.5,
                marginTop: 8,
              }}
            >
              Модуль {mod.number} · урок {idx + 1} из {mod.lessons.length} ·{" "}
              {progress}%
            </p>
          </div>
        </div>
      </section>

      <article className="article">
        <div style={{ color: "var(--accent)", fontWeight: 700, fontSize: 14 }}>
          МОДУЛЬ {mod.number} · {mod.title.toUpperCase()}
        </div>
        <h1>{lesson.title}</h1>
        <p className="summary">{lesson.summary}</p>

        <Prose content={lesson.content} />

        <div className="risk-note" style={{ marginTop: 36 }}>
          <b>Помните:</b> примеры и правила из урока — образовательный материал.
          Торговля на рынках связана с риском, гарантий прибыли не существует.
        </div>

        <div className="lesson-nav">
          {prev ? (
            <Link href={`/course/${mod.slug}/${prev.slug}`} className="prev">
              <small>← Предыдущий урок</small>
              {prev.title}
            </Link>
          ) : (
            <Link href={`/course/${mod.slug}`} className="prev">
              <small>←</small>
              Все уроки модуля
            </Link>
          )}
          {next ? (
            <Link href={`/course/${mod.slug}/${next.slug}`} className="next">
              <small>Следующий урок →</small>
              {next.title}
            </Link>
          ) : nextModule ? (
            <Link href={`/course/${nextModule.slug}`} className="next">
              <small>Дальше: модуль {nextModule.number} →</small>
              {nextModule.title}
            </Link>
          ) : (
            <Link href="/course" className="next">
              <small>Курс завершён 🎓</small>
              Вернуться к программе
            </Link>
          )}
        </div>
      </article>
    </>
  );
}
