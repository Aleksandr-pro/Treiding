/**
 * Регрессионные тесты ядра MIE. Запуск: node mie/tests/engine.test.mjs
 * Движок живёт внутри одиночного HTML-файла и не зависит от DOM,
 * поэтому тесты извлекают его исходник и выполняют в чистом контексте Node.
 */
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const appPath = path.join(root, "public/mie/MIE.html");
const html = readFileSync(appPath, "utf8");

function scriptSource(id) {
  const m = html.match(new RegExp(`<script id="${id}">([\\s\\S]*?)<\\/script>`));
  if (!m) throw new Error(`В HTML нет блока <script id="${id}">`);
  return m[1];
}

let passed = 0;
let failed = 0;
function test(name, fn) {
  try {
    fn();
    passed++;
    console.log("  ✓ " + name);
  } catch (e) {
    failed++;
    console.error("  ✗ " + name + "\n      " + e.message);
  }
}
function eq(actual, expected, note = "") {
  if (!Object.is(actual, expected))
    throw new Error(`${note} ожидалось ${JSON.stringify(expected)}, получено ${JSON.stringify(actual)}`);
}
function ok(value, note = "ожидалось истинное значение") {
  if (!value) throw new Error(note);
}
function deepEq(a, b, note = "") {
  if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(note + " объекты различаются");
}
function md5(p) {
  return createHash("md5").update(readFileSync(p)).digest("hex");
}
function memStorage() {
  const m = new Map();
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: (k) => m.delete(k)
  };
}

// Компиляция без выполнения: ловим синтаксические ошибки и в UI-слое.
new Function(scriptSource("mie-engine"));
new Function(scriptSource("mie-ui"));
const MIE = new Function(scriptSource("mie-engine") + "\nreturn MIE;")();

console.log("MIE • тесты ядра v" + MIE.VERSION);

test("эталон v0.1 с Диска сохранён побайтно", () => {
  const p = path.join(root, "mie/releases/MIE-v0.1.html");
  ok(existsSync(p), "нет файла MIE-v0.1.html");
  eq(md5(p), "0dc21e7625574ad1fa6052c94fbc0666", "контрольная сумма эталона");
  const spec = path.join(root, "mie/releases/README-v0.1.md");
  ok(existsSync(spec), "нет спецификации владельца");
});

test("одиночный файл не тянет внешние ресурсы", () => {
  ok(!/<script[^>]+src=/.test(html), "найден внешний <script src>");
  ok(!/<link[^>]+href=/.test(html), "найден внешний <link href>");
  ok(!/https?:\/\//.test(html), "найден сетевой адрес");
});

test("генератор воспроизводим по seed и сохраняет состояние ГПСЧ", () => {
  const a = MIE.createState(12345);
  const b = MIE.createState(12345);
  const c = MIE.createState(999);
  for (let k = 0; k < 50; k++) { MIE.advance(a); MIE.advance(b); MIE.advance(c); }
  deepEq(a.series, b.series, "одинаковый seed");
  ok(JSON.stringify(a.series) !== JSON.stringify(c.series), "разные seed должны давать разные ряды");
  eq(a.series[0].length, 100, "ряд ограничен 100 точками");
  eq(a.tick, 50);
});

test("сохранение и восстановление продолжают тот же ряд", () => {
  const s = MIE.createState(777);
  for (let k = 0; k < 10; k++) MIE.advance(s);
  const st = memStorage();
  eq(MIE.save(s, st), true);
  const boot = MIE.load(st);
  eq(boot.fresh, false);
  eq(boot.state.tick, s.tick);
  eq(boot.state.cash, s.cash);
  deepEq(boot.state.series, s.series, "ряды после загрузки");
  for (let k = 0; k < 10; k++) { MIE.advance(s); MIE.advance(boot.state); }
  deepEq(boot.state.series, s.series, "ряды после продолжения");
});

test("сделка $50 на 3 тика: $950 сразу, затем $1040 / $950 / $1000", () => {
  function outcome(factor) {
    const s = MIE.createState(1);
    const r = MIE.enter(s, 1, 50, 3, 0, "2026-12-16T00:00:00.000Z");
    ok(r.ok, "вход в сделку отклонён: " + r.reason);
    eq(s.cash, 95000, "баланс сразу после входа");
    eq(s.opened.length, 1);
    eq(s.opened[0].endTick, 3, "конечный тик");
    eq(s.opened[0].horizonTicks, 3, "горизонт");
    eq(s.opened[0].openedAtUTC, "2026-12-16T00:00:00.000Z", "время UTC зафиксировано");
    eq(s.opened[0].modelVersion, "sma10-30@0.2", "версия модели");
    s.tick = 3;
    const a = s.series[0];
    a[a.length - 1] = s.opened[0].start * factor;
    eq(MIE.settle(s), 1, "закрыта одна позиция");
    eq(s.closed.length, 1);
    eq(s.opened.length, 0);
    eq(MIE.settle(s), 0, "повторный расчёт ничего не закрывает");
    eq(s.closed.length, 1, "журнал без дублей");
    return s.cash;
  }
  eq(outcome(1.01), 104000, "победа");
  eq(outcome(0.99), 95000, "поражение");
  eq(outcome(1), 100000, "ничья");
});

test("отказ при сроке 301, дробной ставке, переборе баланса и на паузе", () => {
  const s = MIE.createState(2);
  ok(!MIE.enter(s, 1, 50, 301, 0).ok, "срок 301 должен отклоняться");
  ok(!MIE.enter(s, 1, 0, 3, 0).ok, "нулевая ставка");
  ok(!MIE.enter(s, 1, 1.5, 3, 0).ok, "дробная ставка");
  ok(!MIE.enter(s, 1, 2000, 3, 0).ok, "ставка больше баланса");
  ok(!MIE.enter(s, 1, 50, 0, 0).ok, "нулевой срок");
  ok(!MIE.enter(s, 0, 50, 3, 0).ok, "неверное направление");
  ok(!MIE.enter(s, 1, 50, 3, 99).ok, "неверный инструмент");
  s.running = false;
  ok(!MIE.enter(s, 1, 50, 3, 0).ok, "вход на паузе");
  s.running = true;
  ok(MIE.enter(s, 1, 50, 3, 0).ok, "корректный вход после снятия паузы");
});

test("после перезапуска позиция закрывается ровно один раз", () => {
  const st = memStorage();
  const s = MIE.createState(2026);
  ok(MIE.enter(s, 1, 50, 3, 2).ok);
  MIE.save(s, st);
  const boot = MIE.load(st);
  eq(boot.fresh, false);
  eq(boot.state.tick, 0, "тики не догнаны");
  eq(boot.state.opened.length, 1, "позиция пережила перезапуск");
  eq(boot.state.cash, 95000);
  for (let k = 0; k < 3; k++) MIE.advance(boot.state);
  eq(boot.state.closed.length, 1, "позиция закрылась");
  const cash = boot.state.cash;
  MIE.advance(boot.state);
  MIE.settle(boot.state);
  eq(boot.state.closed.length, 1, "повторного закрытия нет");
  eq(boot.state.cash, cash, "баланс не изменился повторно");
  MIE.save(boot.state, st);
  const again = MIE.load(st);
  eq(again.state.closed.length, 1);
  eq(again.state.cash, cash);
  eq(again.settledOnLoad, 0);
  MIE.advance(again.state);
  eq(again.state.closed.length, 1);
  eq(again.state.cash, cash);
});

test("позиция с наступившим сроком закрывается один раз при загрузке", () => {
  const s = MIE.createState(5);
  MIE.enter(s, -1, 10, 1, 0);
  s.tick = 1;
  const st = memStorage();
  MIE.save(s, st);
  const boot = MIE.load(st);
  eq(boot.settledOnLoad, 1);
  eq(boot.state.closed.length, 1);
  eq(boot.state.opened.length, 0);
  MIE.save(boot.state, st);
  const again = MIE.load(st);
  eq(again.state.closed.length, 1);
  eq(again.settledOnLoad, 0);
  eq(again.state.cash, boot.state.cash);
});

test("несовместимая версия и повреждённое сохранение → новая сессия", () => {
  const st = memStorage();
  st.setItem(MIE.STORAGE_KEY, JSON.stringify({ version: 1, tick: 9 }));
  let r = MIE.load(st);
  ok(r.fresh);
  ok(r.error.includes("Версия"), "сообщение о версии");
  eq(r.state.tick, 0);
  eq(r.state.cash, 100000);
  st.setItem(MIE.STORAGE_KEY, "{не json");
  r = MIE.load(st);
  ok(r.fresh);
  ok(r.error, "сообщение об ошибке разбора");
  const broken = MIE.snapshot(MIE.createState(3));
  broken.series = [];
  st.setItem(MIE.STORAGE_KEY, JSON.stringify(broken));
  r = MIE.load(st);
  ok(r.fresh);
  ok(r.error.includes("ряды"), "сообщение о рядах");
});

test("дубли в журнале устраняются при восстановлении", () => {
  const s = MIE.createState(8);
  MIE.enter(s, 1, 10, 1, 0);
  s.tick = 1;
  MIE.settle(s);
  const raw = MIE.snapshot(s);
  raw.closed.push(raw.closed[0]);
  raw.opened.push(raw.closed[0]);
  const restored = MIE.restore(raw);
  eq(restored.closed.length, 1);
  eq(restored.opened.length, 0);
  ok(restored.nextId > 1, "nextId не должен переиспользовать id");
});

test("CSV совместим с v0.1; исследовательский экспорт несёт метаданные", () => {
  const s = MIE.createState(11);
  MIE.enter(s, 1, 50, 3, 0);
  s.tick = 3;
  MIE.settle(s);
  const csv = MIE.toCSV(s.closed).split("\n");
  eq(csv[0], "market,direction,stakeUSD,entry,exit,endTick,pnlUSD");
  eq(csv.length, 2);
  const research = MIE.toResearchCSV(s.closed).split("\n");
  ok(research[0].includes("modelVersion"));
  ok(research[0].includes("openedAtUTC"));
  ok(research[0].includes("signalAtEntry"));
  ok(research[1].includes("synthetic/mulberry32"));
  ok(research[1].includes("sma10-30@0.2"));
});

test("офлайн: тики не начисляются по прошедшему времени", () => {
  const s = MIE.createState(4);
  for (let k = 0; k < 5; k++) MIE.advance(s);
  MIE.enter(s, 1, 50, 10, 0);
  const st = memStorage();
  MIE.save(s, st, "2020-01-01T00:00:00.000Z");
  const boot = MIE.load(st);
  eq(boot.state.tick, 5);
  eq(boot.state.opened.length, 1);
  eq(boot.state.opened[0].endTick, 15);
  ok(boot.offline.includes("не начисляются"));
});

test("пауза сохраняется после перезагрузки", () => {
  const s = MIE.createState(6);
  s.running = false;
  const st = memStorage();
  MIE.save(s, st);
  const boot = MIE.load(st);
  eq(boot.state.running, false);
  eq(MIE.advance(boot.state), 0);
  eq(boot.state.tick, 0);
});

test("сигнал возвращает «неопределённость» на плоском ряде", () => {
  const s = MIE.createState(1);
  s.series[0] = Array(100).fill(1.083);
  eq(MIE.signal(s, 0).dir, 0);
  ok(MIE.signal(s, 0).label.includes("Неопределённость"));
  s.series[0] = Array.from({ length: 100 }, (_, i) => 1 + i * 0.001);
  eq(MIE.signal(s, 0).dir, 1);
  s.series[0] = Array.from({ length: 100 }, (_, i) => 2 - i * 0.001);
  eq(MIE.signal(s, 0).dir, -1);
});

test("снимок релиза v0.2 совпадает с рабочим файлом", () => {
  const release = path.join(root, "mie/releases/MIE-v0.2.html");
  ok(existsSync(release), "нет снимка релиза");
  eq(md5(release), md5(appPath), "снимок отличается от public/mie/MIE.html");
});

console.log(`\nПройдено: ${passed}, провалено: ${failed}`);
if (failed) process.exit(1);
