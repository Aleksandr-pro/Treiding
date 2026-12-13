import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ textAlign: "center", padding: "60px 0" }}>
        <div style={{ fontSize: 56, marginBottom: 12 }}>🔍</div>
        <h1 style={{ fontSize: 34, fontWeight: 800, marginBottom: 12 }}>
          Страница не найдена
        </h1>
        <p style={{ color: "var(--muted)", marginBottom: 26 }}>
          Возможно, урок был перемещён или ссылка устарела.
        </p>
        <Link href="/course" className="btn btn-primary">
          К программе курса
        </Link>
      </div>
    </section>
  );
}
