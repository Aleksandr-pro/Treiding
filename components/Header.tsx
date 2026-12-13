import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          <span className="logo-mark">T</span>
          <span>
            Treiding<span style={{ color: "var(--accent)" }}>.pro</span>
          </span>
        </Link>
        <nav className="nav">
          <Link href="/course">Программа курса</Link>
          <Link href="/#author">Автор</Link>
          <Link href="/#pricing">Тарифы</Link>
          <Link href="/#faq">Вопросы</Link>
        </nav>
        <Link href="/course" className="btn btn-primary">
          Начать бесплатно
        </Link>
      </div>
    </header>
  );
}
