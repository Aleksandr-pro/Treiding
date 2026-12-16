import Link from "next/link";
import { siteConfig, modules, totalLessons } from "@/lib/curriculum";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="logo" style={{ marginBottom: 14 }}>
              <span className="logo-mark">T</span>
              <span>
                Treiding<span style={{ color: "var(--accent)" }}>.pro</span>
              </span>
            </div>
            <p>
              Полный курс по трейдингу от {siteConfig.author}. Старт с
              минимального депозита {siteConfig.minDeposit}. Учебные материалы
              не являются индивидуальной инвестиционной рекомендацией.
            </p>
          </div>
          <div>
            <h4>Курс</h4>
            <Link href="/course">Программа ({totalLessons} уроков)</Link>
            {modules.slice(0, 4).map((m) => (
              <Link key={m.slug} href={`/course/${m.slug}`}>
                {m.number}. {m.title}
              </Link>
            ))}
          </div>
          <div>
            <h4>Разделы</h4>
            <a href="/mie/MIE.html">MIE · терминал v0.2</a>
            <Link href="/#author">Автор курса</Link>
            <Link href="/#pricing">Тарифы</Link>
            <Link href="/#faq">Частые вопросы</Link>
            <Link href="/course">Начать обучение</Link>
          </div>
        </div>
        <div className="risk-note" style={{ marginBottom: 26 }}>
          <b>Предупреждение о рисках:</b> торговля на финансовых рынках
          сопряжена с риском потери капитала. Результаты на прошлых периодах не
          гарантируют будущую прибыль. Курс носит образовательный характер и не
          является индивидуальной инвестиционной рекомендацией. Гарантий
          прибыли не даёт ни один преподаватель — даёт работу дисциплина и
          риск-менеджмент.
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {siteConfig.name} · Автор курса:{" "}
            {siteConfig.author}
          </span>
          <span>Сделано для тех, кто начинает с $5</span>
        </div>
      </div>
    </footer>
  );
}
