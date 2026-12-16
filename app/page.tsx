import Link from "next/link";
import { modules, totalLessons, siteConfig } from "@/lib/curriculum";
import LeadForm from "@/components/LeadForm";

const benefits = [
  {
    icon: "🛡️",
    title: "Риск-менеджмент прежде всего",
    text: "Правило 1–2% на сделку, стопы и лимиты просадки. Сначала учимся не терять, потом — зарабатывать.",
  },
  {
    icon: "📈",
    title: "Готовые торговые системы",
    text: "Стратегия «Пробой + ретест» и стратегия на скользящих средних с точными правилами входа и выхода.",
  },
  {
    icon: "🧠",
    title: "Психология и дисциплина",
    text: "Чек-листы, торговый журнал и работа с эмоциями — то, что реально отделяет прибыльного трейдера.",
  },
  {
    icon: "💵",
    title: "Старт с депозита от $5",
    text: "Не нужно вкладывать тысячи. Учитесь на минимальном депозите, рискуя центами на сделку.",
  },
  {
    icon: "🗓️",
    title: "Программа на 30 дней",
    text: "Пошаговое расписание на первый месяц: что читать, что трогать и когда выходить на реальный счёт.",
  },
  {
    icon: "♾️",
    title: "Доступ сейчас бесплатный",
    text: "Весь курс открыт бесплатно на старте. Пройдите его целиком и поделитесь результатом.",
  },
];

const steps = [
  {
    n: "01",
    t: "Изучите теорию",
    d: "8 модулей и уроки по 5–7 минут: от базовых понятий до масштабирования депозита.",
  },
  {
    n: "02",
    t: "Торгуйте на демо",
    d: "Откройте демо-счёт и выполните 50 сделок строго по правилам системы.",
  },
  {
    n: "03",
    t: "Ведите журнал",
    d: "Каждая сделка — в журнал. Еженедельный разбор показывает ваши реальные ошибки.",
  },
  {
    n: "04",
    t: "Выходите на реал с $5",
    d: "Когда статистика на демо позитивна — микро-сделки на реальном счёте с риском 1–2%.",
  },
];

const faqs = [
  {
    q: "Правда ли, что курс гарантирует прибыль 101%?",
    a: "Нет — и будьте осторожны с теми, кто это обещает. Ни один трейдер, брокер или курс не может гарантировать прибыль: рынок всегда содержит риск. Что даёт этот курс — рабочую систему, риск-менеджмент и дисциплину, которые создают статистическое преимущество на дистанции. Именно так зарабатывают профессионалы: не одной удачной сделкой, а сотней сделок по правилам.",
  },
  {
    q: "Можно ли начать реально с $5?",
    a: "Да. Минимальный депозит для старта — $5. Этого хватает, чтобы отработать дисциплину на микро-лотах с реальными, пусть и копеечными, деньгами. Основная цель первых недель — навык, а не доход.",
  },
  {
    q: "Нужен ли опыт и специальное образование?",
    a: "Нет. Курс начинается с нуля: что такое трейдинг, как устроен рынок, какие есть ордера. Достаточно желания уделять 30–40 минут в день.",
  },
  {
    q: "Сколько времени занимает обучение?",
    a: "Весь теоретический курс можно пройти за 1–2 недели. Полный путь — программа на 30 дней: теория, практика на демо, журнал и выход на минимальный реальный счёт.",
  },
  {
    q: "Какие инструменты и рынки рассматриваются?",
    a: "Валютный рынок (форекс), криптовалюты, акции и CFD. На старте рекомендуем сосредоточиться на 1–2 инструментах — глубина важнее количества.",
  },
  {
    q: "Почему курс бесплатный?",
    a: "На старте продукта мы открываем полный доступ бесплатно: нам важны отзывы учеников и реальные результаты. Позже появятся платные тарифы с наставником, а базовая программа останется доступной.",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="badge">
              🎓 Автор: {siteConfig.author} · Старт с {siteConfig.minDeposit}
            </span>
            <h1>
              Полный курс по трейдингу:{" "}
              <span className="accent">от первого $5 до устойчивой торговли</span>
            </h1>
            <p className="hero-sub">
              Системное обучение трейдингу без магии и обещаний «лёгких
              миллионов»: риск-менеджмент, технический анализ, готовые стратегии
              и психология. {siteConfig.author} разбирает путь ученика
              пошагово — от теории до первых сделок на реальном счёте.
            </p>
            <div className="hero-actions">
              <Link href="/course" className="btn btn-primary btn-lg">
                Начать обучение бесплатно →
              </Link>
              <Link href="/course" className="btn btn-ghost btn-lg">
                Программа курса
              </Link>
              <a href="/mie/MIE.html" className="btn btn-ghost btn-lg">
                MIE · терминал
              </a>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <b>{totalLessons}</b>
                <span>уроков в курсе</span>
              </div>
              <div className="stat">
                <b>{modules.length}</b>
                <span>модулей</span>
              </div>
              <div className="stat">
                <b>от $5</b>
                <span>минимальный депозит</span>
              </div>
              <div className="stat">
                <b>0 $</b>
                <span>стоимость сейчас</span>
              </div>
            </div>
          </div>

          <div className="hero-card">
            <div className="hero-card-head">
              <b>EUR/USD · H1</b>
              <span className="pill">Система «Пробой + ретест»</span>
            </div>
            <svg
              className="chart"
              viewBox="0 0 420 220"
              role="img"
              aria-label="Пример графика с торговой системой"
            >
              <defs>
                <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00dc82" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#00dc82" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[40, 80, 120, 160, 200].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="420"
                  y2={y}
                  stroke="#1e2a42"
                  strokeWidth="1"
                />
              ))}
              <path
                d="M0,170 L30,160 L60,168 L90,145 L120,150 L150,120 L180,128 L210,100 L240,108 L270,80 L300,92 L330,60 L360,70 L390,42 L420,50"
                fill="none"
                stroke="#00dc82"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path
                d="M0,170 L30,160 L60,168 L90,145 L120,150 L150,120 L180,128 L210,100 L240,108 L270,80 L300,92 L330,60 L360,70 L390,42 L420,50 L420,220 L0,220 Z"
                fill="url(#fill)"
              />
              <line
                x1="0"
                y1="128"
                x2="420"
                y2="128"
                stroke="#f5b942"
                strokeWidth="1.5"
                strokeDasharray="6 5"
              />
              <text x="8" y="120" fill="#f5b942" fontSize="11">
                Уровень · ретест
              </text>
              <circle cx="180" cy="128" r="5" fill="#00dc82" />
              <text x="192" y="146" fill="#8fa0bf" fontSize="11">
                Вход
              </text>
            </svg>
            <div className="hero-card-foot">
              <span>
                Риск на сделку: <b>1%</b>
              </span>
              <span>
                R:R: <b>1:2</b>
              </span>
              <span>
                Стоп: <b>технический</b>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* AUTHOR */}
      <section className="section section-alt" id="author">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Автор курса</span>
            <h2>{siteConfig.author}</h2>
            <p>
              Практикующий трейдер и преподаватель: ведёт учеников от полного
              нуля до самостоятельной торговли по системе.
            </p>
          </div>
          <div className="author-card">
            <div className="author-avatar">ОА</div>
            <div>
              <h3>{siteConfig.author}</h3>
              <div className="role">
                Автор курса · трейдер · наставник
              </div>
              <p>
                «Я не обещаю 100% прибыль — так не бывает ни у кого. Я даю то,
                что работает: систему, риск-менеджмент и дисциплину. Мой ученик
                начинает с любого депозита — минимальный порог всего $5 — и
                проходит путь от первой теории до первых сделок на реальном
                счёте по чек-листу.»
              </p>
              <p>
                Метод курса построен на практике: каждый модуль заканчивается
                действием на графике, а первые 30 дней расписаны по дням.
              </p>
              <div className="author-facts">
                <div>
                  <b>с {siteConfig.minDeposit}</b>
                  <span>стартовый депозит</span>
                </div>
                <div>
                  <b>{modules.length} модулей</b>
                  <span>структурированная программа</span>
                </div>
                <div>
                  <b>30 дней</b>
                  <span>план первого месяца</span>
                </div>
                <div>
                  <b>0 $</b>
                  <span>доступ на старте</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Что внутри</span>
            <h2>Курс, который учит торговать, а не «верить в сигналы»</h2>
            <p>
              Никаких «сигналов с 100% точностью». Только навыки, которые
              остаются с вами навсегда.
            </p>
          </div>
          <div className="grid-3">
            {benefits.map((b) => (
              <div className="card" key={b.title}>
                <div className="icon">{b.icon}</div>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAM */}
      <section className="section section-alt" id="program">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Программа</span>
            <h2>8 модулей, {totalLessons} уроков</h2>
            <p>
              От «что такое трейдинг» до масштабирования депозита. Каждый урок
              — 5–7 минут + задание на графике.
            </p>
          </div>
          <div className="grid-3">
            {modules.map((m) => (
              <Link key={m.slug} href={`/course/${m.slug}`} className="module-card">
                <span className="module-num">{m.number}</span>
                <h3>{m.title}</h3>
                <p>{m.description}</p>
                <ul className="module-lessons">
                  {m.lessons.slice(0, 3).map((l) => (
                    <li key={l.slug}>{l.title}</li>
                  ))}
                  {m.lessons.length > 3 && (
                    <li>… ещё {m.lessons.length - 3} урока</li>
                  )}
                </ul>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <Link href="/course" className="btn btn-primary btn-lg">
              Открыть всю программу →
            </Link>
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Как проходит обучение</span>
            <h2>Четыре шага от нуля до первых сделок</h2>
            <p>Путь ученика расписан по шагам — без хаоса и «сам разберётся».</p>
          </div>
          <div className="grid-4">
            {steps.map((s) => (
              <div className="step" key={s.n}>
                <b className="n">{s.n}</b>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="section section-alt" id="pricing">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Тарифы</span>
            <h2>Сейчас курс бесплатный</h2>
            <p>
              На старте мы открыли всю программу бесплатно. Позже появятся
              платные тарифы с наставником — базовый доступ останется.
            </p>
          </div>
          <div className="grid-3">
            <div className="price-card">
              <h3>Базовый</h3>
              <div className="price">
                0 $ <small>/ навсегда</small>
              </div>
              <ul className="price-list">
                <li>Все {modules.length} модулей и {totalLessons} уроков</li>
                <li>Готовые торговые системы</li>
                <li>Шаблоны чек-листа и журнала</li>
                <li>Программа первых 30 дней</li>
              </ul>
              <Link href="/course" className="btn btn-ghost">
                Начать бесплатно
              </Link>
            </div>
            <div className="price-card featured">
              <span className="tag">РЕКОМЕНДУЕМ · СЕЙЧАС БЕСПЛАТНО</span>
              <h3>Полный</h3>
              <div className="price">
                0 $ <small>/ пока открыт</small>
              </div>
              <ul className="price-list">
                <li>Всё из тарифа «Базовый»</li>
                <li>Разбор сетапов «Пробой + ретест» и MA</li>
                <li>Модуль психологии и дисциплины</li>
                <li>Недельные шаблоны отчётов</li>
                <li>Доступ к обновлениям курса</li>
              </ul>
              <Link href="/course" className="btn btn-primary">
                Получить доступ
              </Link>
            </div>
            <div className="price-card">
              <h3>С наставником</h3>
              <div className="price">
                скоро <small>/ по заявке</small>
              </div>
              <ul className="price-list">
                <li>Всё из тарифа «Полный»</li>
                <li>Личные разборы сделок</li>
                <li>Проверка торгового журнала</li>
                <li>Индивидуальный план на 30 дней</li>
              </ul>
              <a href="#lead" className="btn btn-ghost">
                Оставить заявку
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section" id="faq">
        <div className="container" style={{ maxWidth: 820 }}>
          <div className="section-head">
            <span className="eyebrow">FAQ</span>
            <h2>Частые вопросы</h2>
          </div>
          {faqs.map((f) => (
            <details className="faq-item" key={f.q}>
              <summary>{f.q}</summary>
              <div className="faq-body">{f.a}</div>
            </details>
          ))}
        </div>
      </section>

      {/* CTA + FORM */}
      <section className="section" id="lead">
        <div className="container">
          <div className="cta">
            <h2>Начните торговать по системе уже сегодня</h2>
            <p>
              Оставьте контакт — откроем полный доступ к курсу и пришлём
              программу первых 30 дней. Старт возможен с депозита от $5.
            </p>
            <LeadForm />
          </div>
          <div className="risk-note" style={{ marginTop: 26 }}>
            <b>Важно:</b> трейдинг связан с риском потери капитала. Никакой
            курс не может гарантировать прибыль — успех определяется
            дисциплиной, риск-менеджментом и объёмом практики. Материалы курса
            носят образовательный характер и не являются инвестиционной
            рекомендацией.
          </div>
        </div>
      </section>
    </>
  );
}
