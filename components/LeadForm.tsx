"use client";

import { useState } from "react";

export default function LeadForm() {
  const [sent, setSent] = useState(false);
  const [contact, setContact] = useState("");

  if (sent) {
    return (
      <p className="form-success">
        ✅ Заявка принята! Мы свяжемся с вами и откроем доступ к курсу.
      </p>
    );
  }

  return (
    <form
      className="lead-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (contact.trim().length >= 3) setSent(true);
      }}
    >
      <input
        type="text"
        placeholder="Ваш Telegram или e-mail"
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        required
        minLength={3}
        aria-label="Контакт"
      />
      <button type="submit" className="btn btn-primary btn-lg">
        Получить доступ
      </button>
      <p className="form-note" style={{ width: "100%" }}>
        Курс сейчас бесплатный. Оставьте контакт — откроем доступ и пришлём
        программу.
      </p>
    </form>
  );
}
