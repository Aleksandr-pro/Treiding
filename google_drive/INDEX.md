# AI Coding Skills — индекс библиотеки

Обновлено: 2026-12-16. Активны 56 Skills из девяти исходных ZIP. Пять новых архивов проверены; добавлены 13 Skills с подтверждёнными или явно указанными условиями лицензии. Исходные ZIP сохранены без изменения байтов; оригинальные `SKILL.md` не редактировались.

> Перед использованием: прочитайте только этот INDEX, затем `00_CORE/CORE_INSTRUCTIONS.md` и `SKILL.md` нужного Skill. Не загружайте всю библиотеку без необходимости.

## Структура

- `00_CORE/CORE_INSTRUCTIONS.md` — общие правила использования, без сторонних Skills.
- `01_CONTEXT/` — исследование контекста, архитектуры и домена.
- `02_DEVELOPMENT/` — проектирование и внесение изменений.
- `03_TESTING/` — тестирование и диагностика.
- `04_REVIEW/` — проверка изменений.
- `05_SPECIALIZED/` — остальные специализированные инженерные, инструментальные, планировочные и текстовые Skills.
- `99_ARCHIVES/` — неизменённые исходные ZIP после проверки установки.
- `manifest.json` — машинно-читаемый список Skills, файлов, размеров, MD5 и статуса лицензий.
- `upload_plan.json` — план синхронизации: уже существующие файлы, обновление индекса и новые файлы импорта. Сам файл плана не перечисляет себя.

Всего активных Skills: **56**. По категориям: `01_CONTEXT` — 5, `02_DEVELOPMENT` — 7, `03_TESTING` — 3, `04_REVIEW` — 1, `05_SPECIALIZED` — 40. `UNSORTED` не создан: у всех активных Skills назначение и первичное применение определены по метаданным/README. Кандидаты с неподтверждёнными лицензиями остаются только в неизменённых ZIP в `99_ARCHIVES/` и не считаются активными.

## Источники (ZIP-архивы)

| ZIP (хранятся в `99_ARCHIVES/`) | Исходный репозиторий | Найдено / добавлено | Размер / MD5 исходника |
|---|---|---:|---|
| `agent-skills-main.zip` | [Data-System-School/agent-skills](https://github.com/Data-System-School/agent-skills) | 1 / 1 | 115,260 B / `2f4fe32975ca3dd89c4db8774e8ea988` |
| `code-context-skills-main.zip` | [Kaixinlaowu/code-context-skills](https://github.com/Kaixinlaowu/code-context-skills) | 2 / 2 | 54,965 B / `81c6baef744db5bfe97e5b8677b2e793` |
| `codex-explore-skill-main.zip` | [oil-oil/codex-explore-skill](https://github.com/oil-oil/codex-explore-skill) | 1 / 1 | 7,098 B / `160144ac733486d9815489829694ec1c` |
| `skills-main.zip` | [mattpocock/skills](https://github.com/mattpocock/skills) | 39 / 39 | 406,721 B / `50420467b10a36e46d7d9acabee9eb5c` |
| `3d-web-pack-main.zip` | [skinnye/3d-web-pack](https://github.com/skinnye/3d-web-pack) | 4 / 4 | 40,973 B / `ce7048412a441c814b45d29c00cc4d84` |
| `3d-website-skill-main.zip` | [deveshpunjabi/3d-website-architect](https://github.com/deveshpunjabi/3d-website-architect) | 1 / 1 | 59,810 B / `9f4bf83a70c648ed4f28c10fbf6347b7` |
| `3DWEB-NIVEL-DIOS-main.zip` | [semaes111/3DWEB-NIVEL-DIOS](https://github.com/semaes111/3DWEB-NIVEL-DIOS) | 21 / 1 | 274,246 B / `72c66da78b6dcc5043ea2bc49fe240e3` |
| `ClaudeSkills-main.zip` | [TPN-Labs/ClaudeSkills](https://github.com/TPN-Labs/ClaudeSkills) | 7 / 0 | 412,637 B / `dd2311525b2034761ed791a5e59f74b3` |
| `ui-ux-pro-max-skill-main.zip` | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 13 вхождений (7 уникальных) / 7 | 9,099,839 B / `9b0328e69923d2757cf519ee47da0800` |

В `99_ARCHIVES/` находятся девять неизменённых исходных ZIP: четыре прежних и пять новых. Все пять новых MD5 сверены с объектами Drive; исходники перемещены в архив после проверки, не удалены и не перепакованы. `forza-style-city-map-design.zip` (вне папки библиотеки) не связан с Coding Skills и оставлен без изменений.

## Полный список Skills

### 01_CONTEXT — 5 Skills

#### `domain-modeling`

- **Назначение:** Уточняет язык предметной области, помогает вести глоссарий и ADR.
- **Когда использовать:** Используйте, когда термины/правила предметной области неясны или нужно зафиксировать их в glossary/ADR.
- **Категория / путь:** `01_CONTEXT` · [`01_CONTEXT/domain-modeling/`](01_CONTEXT/domain-modeling/) (основной файл: [`SKILL.md`](01_CONTEXT/domain-modeling/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `ADR-FORMAT.md`, `GLOSSARY-FORMAT.md`, `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `explore`

- **Назначение:** Исследует незнакомый репозиторий в режиме чтения, собирает вызовы, ключевые файлы и маршрут дальнейшего чтения.
- **Когда использовать:** Используйте перед крупной задачей в незнакомом репозитории, миграцией, межмодульным багом или ревью; не для простого поиска одного файла.
- **Категория / путь:** `01_CONTEXT` · [`01_CONTEXT/explore/`](01_CONTEXT/explore/) (основной файл: [`SKILL.md`](01_CONTEXT/explore/SKILL.md))
- **Исходник:** [oil-oil/codex-explore-skill](https://github.com/oil-oil/codex-explore-skill), архив `codex-explore-skill-main.zip`
- **Полный набор файлов Skill:** `.gitignore`, `LICENSE`, `README.md`, `agents/openai.yaml`, `references/claude-explore-agent-research.md`. Зависимости/условия: Возможность read-only sub-agent у хоста; README описывает fallback; отдельный API key не нужен.

#### `improve-codebase-architecture`

- **Назначение:** Ищет возможности улучшить архитектуру, создаёт визуальный HTML-отчёт и помогает выбрать направление.
- **Когда использовать:** Используйте для целевого анализа возможностей архитектурного улучшения, а не для обычного изменения одного файла.
- **Категория / путь:** `01_CONTEXT` · [`01_CONTEXT/improve-codebase-architecture/`](01_CONTEXT/improve-codebase-architecture/) (основной файл: [`SKILL.md`](01_CONTEXT/improve-codebase-architecture/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `HTML-REPORT.md`, `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `investigate-codebase`

- **Назначение:** Создаёт проверяемую модель существующей кодовой базы: ориентация, архитектура, поток выполнения/данных, влияние diff/PR и независимая проверка изменений.
- **Когда использовать:** Используйте для доказательного разбора незнакомого большого репозитория, потока выполнения/данных, diff или вопроса «как это работает?».
- **Категория / путь:** `01_CONTEXT` · [`01_CONTEXT/investigate-codebase/`](01_CONTEXT/investigate-codebase/) (основной файл: [`SKILL.md`](01_CONTEXT/investigate-codebase/SKILL.md))
- **Исходник:** [Data-System-School/agent-skills](https://github.com/Data-System-School/agent-skills), архив `agent-skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`, `assets/icon.svg`, `references/analyze-pr-impact.md`, `references/orient-large-codebase.md`, `references/trace-runtime-flow.md`, `references/verify-generated-code.md`. Зависимости/условия: Читает целевой репозиторий; дополнительные требования к пакетам в README не заявлены.

#### `project-map`

- **Назначение:** Анализирует модули, ссылки и общие контракты; формирует индекс связей и автономную HTML-карту архитектуры.
- **Когда использовать:** Используйте, когда нужен обзор архитектуры, связи upstream/downstream или обновляемая офлайн-карта проекта.
- **Категория / путь:** `01_CONTEXT` · [`01_CONTEXT/project-map/`](01_CONTEXT/project-map/) (основной файл: [`SKILL.md`](01_CONTEXT/project-map/SKILL.md))
- **Исходник:** [Kaixinlaowu/code-context-skills](https://github.com/Kaixinlaowu/code-context-skills), архив `code-context-skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`, `assets/viewer.html`, `references/graph-schema.md`, `scripts/project_map.py`. Зависимости/условия: Python 3; скрипт использует стандартную библиотеку; Git предпочтителен для инвентаризации, если доступен.

### 02_DEVELOPMENT — 7 Skills

#### `change-with-context`

- **Назначение:** Выполняет межмодульное изменение по фактическим связям проекта, проверяет потребителей общего контракта и ограничивает область правок.
- **Когда использовать:** Используйте для изменения публичного API, события, общей конфигурации, схемы данных или поведения, затрагивающего несколько модулей.
- **Категория / путь:** `02_DEVELOPMENT` · [`02_DEVELOPMENT/change-with-context/`](02_DEVELOPMENT/change-with-context/) (основной файл: [`SKILL.md`](02_DEVELOPMENT/change-with-context/SKILL.md))
- **Исходник:** [Kaixinlaowu/code-context-skills](https://github.com/Kaixinlaowu/code-context-skills), архив `code-context-skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`, `references/change-protocol.md`, `scripts/check_change.py`. Зависимости/условия: Зависит от `../01_CONTEXT/project-map`; Python 3 (стандартная библиотека); проверки сборки/типов — средствами целевого проекта.

#### `codebase-design`

- **Назначение:** Помогает углублять модули, проектировать интерфейсы и швы, улучшать тестируемость и навигацию по коду.
- **Когда использовать:** Используйте при проектировании нового шва/API, улучшении слишком сложного модуля или повышении тестируемости.
- **Категория / путь:** `02_DEVELOPMENT` · [`02_DEVELOPMENT/codebase-design/`](02_DEVELOPMENT/codebase-design/) (основной файл: [`SKILL.md`](02_DEVELOPMENT/codebase-design/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `DEEPENING.md`, `DESIGN-IT-TWICE.md`, `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `implement`

- **Назначение:** Реализует работу по имеющейся спецификации или набору задач.
- **Когда использовать:** Используйте, когда спецификация или tickets уже готовы и требуется выполнить реализацию.
- **Категория / путь:** `02_DEVELOPMENT` · [`02_DEVELOPMENT/implement/`](02_DEVELOPMENT/implement/) (основной файл: [`SKILL.md`](02_DEVELOPMENT/implement/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `implement-spec`

- **Назначение:** Реализует код по результату процессов to-spec и to-tickets.
- **Когда использовать:** Используйте, если уже создана спецификация и набор задач именно через связанный процесс to-spec/to-tickets.
- **Категория / путь:** `02_DEVELOPMENT` · [`02_DEVELOPMENT/implement-spec/`](02_DEVELOPMENT/implement-spec/) (основной файл: [`SKILL.md`](02_DEVELOPMENT/implement-spec/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `prototype`

- **Назначение:** Создаёт временный прототип, чтобы проверить логику, модель состояния или вариант UI.
- **Когда использовать:** Используйте для быстрой проверки гипотезы о поведении, состоянии или интерфейсе; не оставляйте прототип как production-код без отдельной реализации.
- **Категория / путь:** `02_DEVELOPMENT` · [`02_DEVELOPMENT/prototype/`](02_DEVELOPMENT/prototype/) (основной файл: [`SKILL.md`](02_DEVELOPMENT/prototype/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `LOGIC.md`, `UI.md`, `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `scaffold-exercises`

- **Назначение:** Создаёт проверяемую структуру каталогов упражнений, задач, решений и пояснений.
- **Когда использовать:** Используйте для генерации нового комплекта упражнений в учебном репозитории.
- **Категория / путь:** `02_DEVELOPMENT` · [`02_DEVELOPMENT/scaffold-exercises/`](02_DEVELOPMENT/scaffold-exercises/) (основной файл: [`SKILL.md`](02_DEVELOPMENT/scaffold-exercises/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `setup-ts-deep-modules`

- **Назначение:** Настраивает dependency-cruiser для TypeScript-модулей с публичными точками входа и скрытой реализацией.
- **Когда использовать:** Используйте в TypeScript-репозитории, если принято решение ввести границы deep modules и настроить их проверку.
- **Категория / путь:** `02_DEVELOPMENT` · [`02_DEVELOPMENT/setup-ts-deep-modules/`](02_DEVELOPMENT/setup-ts-deep-modules/) (основной файл: [`SKILL.md`](02_DEVELOPMENT/setup-ts-deep-modules/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`, `dependency-cruiser.config.cjs`. Зависимости/условия: Для целевого TypeScript-репозитория требуется dependency-cruiser и существующая среда Node/npm. Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

### 03_TESTING — 3 Skills

#### `diagnosing-bugs`

- **Назначение:** Структурированный цикл диагностики сложных ошибок и проблем производительности.
- **Когда использовать:** Используйте для трудноуловимой ошибки, регрессии или замедления; не заменяет обычную проверку очевидной ошибки.
- **Категория / путь:** `03_TESTING` · [`03_TESTING/diagnosing-bugs/`](03_TESTING/diagnosing-bugs/) (основной файл: [`SKILL.md`](03_TESTING/diagnosing-bugs/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`, `scripts/hitl-loop.template.sh`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `migrate-to-shoehorn`

- **Назначение:** Переводит тестовые данные с type assertion `as` на @total-typescript/shoehorn.
- **Когда использовать:** Используйте только если в проекте применим @total-typescript/shoehorn и задача — обновить тестовые данные.
- **Категория / путь:** `03_TESTING` · [`03_TESTING/migrate-to-shoehorn/`](03_TESTING/migrate-to-shoehorn/) (основной файл: [`SKILL.md`](03_TESTING/migrate-to-shoehorn/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Требует применимости/установки `@total-typescript/shoehorn` в целевом проекте. Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `tdd`

- **Назначение:** Разработка через тесты: red–green–refactor; включая тесты поведения и интеграционные тесты.
- **Когда использовать:** Используйте при реализации функции/исправлении, когда требуется начать с падающего теста и затем пройти red–green–refactor.
- **Категория / путь:** `03_TESTING` · [`03_TESTING/tdd/`](03_TESTING/tdd/) (основной файл: [`SKILL.md`](03_TESTING/tdd/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`, `mocking.md`, `tests.md`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

### 04_REVIEW — 1 Skills

#### `code-review`

- **Назначение:** Проверяет изменения относительно фиксированной точки по стандартам репозитория и соответствию исходной спецификации.
- **Когда использовать:** Используйте перед завершением PR, когда нужно сравнить фактический diff с базой, правилами проекта и исходным запросом.
- **Категория / путь:** `04_REVIEW` · [`04_REVIEW/code-review/`](04_REVIEW/code-review/) (основной файл: [`SKILL.md`](04_REVIEW/code-review/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

### 05_SPECIALIZED — 40 Skills

#### `ask-matt`

- **Назначение:** Маршрутизатор: помогает выбрать подходящий Skill или рабочий процесс из набора Matt Pocock.
- **Когда использовать:** Используйте только как выборщик, если неясно, какой один Skill из набора Matt Pocock подходит; не запускайте его параллельно с выбранным им Skill.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/ask-matt/`](05_SPECIALIZED/ask-matt/) (основной файл: [`SKILL.md`](05_SPECIALIZED/ask-matt/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `PHASE-BOUNDARIES.md`, `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `claude-handoff`

- **Назначение:** Передаёт текущую сессию новому фоновому агенту с кратким контекстом для продолжения.
- **Когда использовать:** Используйте только когда действительно требуется передать задачу отдельному Claude Code/background агенту.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/claude-handoff/`](05_SPECIALIZED/claude-handoff/) (основной файл: [`SKILL.md`](05_SPECIALIZED/claude-handoff/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `ea`

- **Назначение:** Ассистент для делегирования поручений и сохранения усвоенного контекста.
- **Когда использовать:** Используйте для делегируемых административных/контекстных поручений, а не вместо профильного инженерного Skill.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/ea/`](05_SPECIALIZED/ea/) (основной файл: [`SKILL.md`](05_SPECIALIZED/ea/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `git-guardrails-claude-code`

- **Назначение:** Настраивает Claude Code hooks для блокировки опасных Git-команд.
- **Когда использовать:** Используйте только в Claude Code, когда нужны превентивные hooks против явно опасных Git-команд.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/git-guardrails-claude-code/`](05_SPECIALIZED/git-guardrails-claude-code/) (основной файл: [`SKILL.md`](05_SPECIALIZED/git-guardrails-claude-code/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`, `scripts/block-dangerous-git.sh`. Зависимости/условия: Claude Code hooks и Bash; только для Claude Code. Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `grill-me`

- **Назначение:** Проводит настойчивое уточняющее интервью для проработки плана или дизайна.
- **Когда использовать:** Используйте для стресс-проверки плана или решения через интервью.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/grill-me/`](05_SPECIALIZED/grill-me/) (основной файл: [`SKILL.md`](05_SPECIALIZED/grill-me/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `grill-with-docs`

- **Назначение:** Проясняет план или дизайн через уточняющее интервью и одновременно оформляет ADR/глоссарий.
- **Когда использовать:** Используйте, когда решение/план требует уточняющего разговора и результатом должны стать ADR или глоссарий.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/grill-with-docs/`](05_SPECIALIZED/grill-with-docs/) (основной файл: [`SKILL.md`](05_SPECIALIZED/grill-with-docs/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `grilling`

- **Назначение:** Проверяет план, решение или идею серией критических уточняющих вопросов.
- **Когда использовать:** Используйте, когда пользователь просит подвергнуть идею/план критическим вопросам.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/grilling/`](05_SPECIALIZED/grilling/) (основной файл: [`SKILL.md`](05_SPECIALIZED/grilling/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `handoff`

- **Назначение:** Сжимает текущий разговор в документ передачи контекста следующему агенту.
- **Когда использовать:** Используйте при смене агента/сессии, чтобы передать компактный контекст.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/handoff/`](05_SPECIALIZED/handoff/) (основной файл: [`SKILL.md`](05_SPECIALIZED/handoff/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `loop-me`

- **Назначение:** Уточняет у пользователя требования и детали желаемого рабочего процесса.
- **Когда использовать:** Используйте до реализации, если пользовательские требования к новому workflow ещё не определены.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/loop-me/`](05_SPECIALIZED/loop-me/) (основной файл: [`SKILL.md`](05_SPECIALIZED/loop-me/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `perfect-docs`

- **Назначение:** Задаёт целевую структуру документационного сайта: quick start, обучение, guides, reference, проверенные примеры и ссылки.
- **Когда использовать:** Используйте при проектировании или аудите целого документационного сайта, не для правки одной справочной страницы.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/perfect-docs/`](05_SPECIALIZED/perfect-docs/) (основной файл: [`SKILL.md`](05_SPECIALIZED/perfect-docs/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`, `examples.md`, `guides.md`, `learn.md`, `links.md`, `reference.md`, `style.md`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `pr`

- **Назначение:** Готовит текст описания pull request.
- **Когда использовать:** Используйте после реализации, когда нужно написать понятное описание PR.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/pr/`](05_SPECIALIZED/pr/) (основной файл: [`SKILL.md`](05_SPECIALIZED/pr/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `CREDITS.md`, `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `research`

- **Назначение:** Исследует тему по надёжным первичным источникам и сохраняет выводы в Markdown.
- **Когда использовать:** Используйте для сбора проверяемых фактов из официальной документации/первичных источников перед принятием технического решения.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/research/`](05_SPECIALIZED/research/) (основной файл: [`SKILL.md`](05_SPECIALIZED/research/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `retro`

- **Назначение:** Проводит ретроспективу сессии разработки.
- **Когда использовать:** Используйте после завершения работы или спринта, чтобы извлечь улучшения процесса.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/retro/`](05_SPECIALIZED/retro/) (основной файл: [`SKILL.md`](05_SPECIALIZED/retro/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `setup-matt-pocock-skills`

- **Назначение:** Первичная настройка репозитория для engineering Skills: issue tracker, triage labels и доменная документация.
- **Когда использовать:** Используйте только один раз при настройке репозитория под соответствующую экосистему Skills.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/setup-matt-pocock-skills/`](05_SPECIALIZED/setup-matt-pocock-skills/) (основной файл: [`SKILL.md`](05_SPECIALIZED/setup-matt-pocock-skills/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`, `domain.md`, `issue-tracker-github.md`, `issue-tracker-gitlab.md`, `issue-tracker-local.md`, `triage-labels.md`. Зависимости/условия: Для публикации/ведения задач требуется соответствующий настроенный issue tracker; поддержка зависит от Skill. Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `software-factory`

- **Назначение:** Общий словарь и рамка проектирования software factory: задачи, сервисы, runners, trackers и наблюдаемость.
- **Когда использовать:** Используйте для обсуждения инфраструктуры/архитектуры фабрики программных задач и связанных сервисов.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/software-factory/`](05_SPECIALIZED/software-factory/) (основной файл: [`SKILL.md`](05_SPECIALIZED/software-factory/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `EXAMPLE-TASKS.md`, `GIT-HOSTS.md`, `OBSERVABILITY-PLATFORMS.md`, `RUNNERS.md`, `TICKET-TRACKERS.md`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `teach`

- **Назначение:** Объясняет пользователю новую тему или навык в рамках workspace.
- **Когда использовать:** Используйте, когда явная цель — обучить пользователя, а не только выполнить задачу за него.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/teach/`](05_SPECIALIZED/teach/) (основной файл: [`SKILL.md`](05_SPECIALIZED/teach/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `LEARNING-RECORD-FORMAT.md`, `MISSION-FORMAT.md`, `RESOURCES-FORMAT.md`, `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `to-questionnaire`

- **Назначение:** Превращает решение, которое нельзя принять полностью, в анкету для другого участника.
- **Когда использовать:** Используйте, когда для решения не хватает ответа от другого человека/стейкхолдера.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/to-questionnaire/`](05_SPECIALIZED/to-questionnaire/) (основной файл: [`SKILL.md`](05_SPECIALIZED/to-questionnaire/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `to-spec`

- **Назначение:** Сводит текущий разговор в спецификацию и публикует её в настроенном issue tracker.
- **Когда использовать:** Используйте, когда договорённость уже сформирована в разговоре и её нужно превратить в tracker-спецификацию без нового интервью.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/to-spec/`](05_SPECIALIZED/to-spec/) (основной файл: [`SKILL.md`](05_SPECIALIZED/to-spec/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Для публикации/ведения задач требуется соответствующий настроенный issue tracker; поддержка зависит от Skill. Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `to-tickets`

- **Назначение:** Разбивает план/спецификацию на малые задачи-трассеры с зависимостями и публикует в tracker.
- **Когда использовать:** Используйте после планирования, чтобы получить малые исполнимые задачи и явные блокирующие связи.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/to-tickets/`](05_SPECIALIZED/to-tickets/) (основной файл: [`SKILL.md`](05_SPECIALIZED/to-tickets/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Для публикации/ведения задач требуется соответствующий настроенный issue tracker; поддержка зависит от Skill. Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `triage`

- **Назначение:** Проводит задачи и внешние PR через процесс триажа, классифицирует, проверяет и готовит brief для агента.
- **Когда использовать:** Используйте для первичной обработки входящих issues или внешних PR, а не вместо code-review.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/triage/`](05_SPECIALIZED/triage/) (основной файл: [`SKILL.md`](05_SPECIALIZED/triage/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `AGENT-BRIEF.md`, `OUT-OF-SCOPE.md`, `agents/openai.yaml`. Зависимости/условия: Для публикации/ведения задач требуется соответствующий настроенный issue tracker; поддержка зависит от Skill. Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `wait-what`

- **Назначение:** Переформулирует объяснение, если предыдущий ответ не был понят или не сработал.
- **Когда использовать:** Используйте, если пользователь прямо сигнализирует, что предыдущее объяснение не сработало.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/wait-what/`](05_SPECIALIZED/wait-what/) (основной файл: [`SKILL.md`](05_SPECIALIZED/wait-what/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `wayfinder`

- **Назначение:** Планирует крупную работу на несколько сессий как карту решений/задач в issue tracker.
- **Когда использовать:** Используйте для крупного проекта, который не помещается в одну сессию и нуждается в последовательных решениях/задачах.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/wayfinder/`](05_SPECIALIZED/wayfinder/) (основной файл: [`SKILL.md`](05_SPECIALIZED/wayfinder/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Для публикации/ведения задач требуется соответствующий настроенный issue tracker; поддержка зависит от Skill. Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `wizard`

- **Назначение:** Создаёт интерактивный bash-мастер для шагов, которые должен выполнить человек (настройка инфраструктуры, секретов, панели или миграция).
- **Когда использовать:** Используйте, если есть шаги, требующие ручного действия пользователя; мастер не должен подменять действие агента там, где он может выполнить его безопасно.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/wizard/`](05_SPECIALIZED/wizard/) (основной файл: [`SKILL.md`](05_SPECIALIZED/wizard/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`, `template.sh`. Зависимости/условия: Bash для запуска создаваемого мастера; действие человека для шагов, требующих его участия. Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `writing-beats`

- **Назначение:** Собирает исходный материал в последовательность смысловых beats для статьи/текста.
- **Когда использовать:** Используйте после сбора материалов, когда нужен сначала маршрут аргументации/сюжета.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/writing-beats/`](05_SPECIALIZED/writing-beats/) (основной файл: [`SKILL.md`](05_SPECIALIZED/writing-beats/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `writing-for-agents`

- **Назначение:** Помогает писать документацию для агентов и редактировать SKILL.md, AGENTS.md или CLAUDE.md.
- **Когда использовать:** Используйте при создании или изменении агентских инструкций/Skills и их сопровождения.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/writing-for-agents/`](05_SPECIALIZED/writing-for-agents/) (основной файл: [`SKILL.md`](05_SPECIALIZED/writing-for-agents/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `SKILL-MECHANICS.md`, `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `writing-fragments`

- **Назначение:** Исследовательский этап письма: извлекает и группирует фрагменты без преждевременной структуры.
- **Когда использовать:** Используйте на раннем этапе исследования темы, когда материал ещё нельзя надёжно структурировать.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/writing-fragments/`](05_SPECIALIZED/writing-fragments/) (основной файл: [`SKILL.md`](05_SPECIALIZED/writing-fragments/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### `writing-shape`

- **Назначение:** Структурирует исходный материал в статью, абзац за абзацем.
- **Когда использовать:** Используйте после сбора материала и черновой структуры для последовательной сборки статьи.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/writing-shape/`](05_SPECIALIZED/writing-shape/) (основной файл: [`SKILL.md`](05_SPECIALIZED/writing-shape/SKILL.md))
- **Исходник:** [mattpocock/skills](https://github.com/mattpocock/skills), архив `skills-main.zip`
- **Полный набор файлов Skill:** `agents/openai.yaml`. Зависимости/условия: Корневые npm devDependencies в исходном репозитории предназначены для обслуживания/проверки самого репозитория, а не являются runtime-зависимостью каждого Skill.

#### Новые Skills из архивов (добавлены 2026-12-16)

#### `3d-website-architect`

- **Назначение:** Проектирует, реализует, тестирует и подготавливает к выпуску современные сайты с 3D-сценами и продвинутой анимацией.
- **Когда использовать:** Используйте для нового премиального сайта/лендинга с Three.js, React Three Fiber, GSAP или Framer Motion.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/3d-website-architect/`](05_SPECIALIZED/3d-website-architect/) (`SKILL.md`).
- **Исходник / лицензия:** [deveshpunjabi/3d-website-architect](https://github.com/deveshpunjabi/3d-website-architect), `3d-website-skill-main.zip`; MIT (`LICENSE` сохранён в исходном ZIP).
- **Полный набор файлов:** 5 файлов, включая `references/` и `evals/`; полный список и MD5 — в `manifest.json`.

#### `add-postprocessing`

- **Назначение:** Добавляет эффекты постобработки к сцене React Three Fiber: bloom, depth of field, vignette, chromatic aberration, grain, SSAO и другие.
- **Когда использовать:** Используйте, когда требуется более кинематографичный рендер, glow/bloom, глубина резкости или плёночный шум.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/add-postprocessing/`](05_SPECIALIZED/add-postprocessing/) (`SKILL.md`).
- **Исходник / лицензия:** [skinnye/3d-web-pack](https://github.com/skinnye/3d-web-pack), `3d-web-pack-main.zip`; MIT (`LICENSE` сохранён в исходном ZIP).
- **Полный набор файлов:** `SKILL.md`.

#### `banner-design`

- **Назначение:** Создаёт рекламные и информационные баннеры для соцсетей, сайтов, display-рекламы и печати с несколькими направлениями дизайна.
- **Когда использовать:** Используйте для баннера под заданную платформу, стиль, размеры или арт-дирекшн.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/banner-design/`](05_SPECIALIZED/banner-design/) (`SKILL.md`).
- **Исходник / лицензия:** [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), `ui-ux-pro-max-skill-main.zip`, версия репозитория 2.15.0; MIT.
- **Полный набор файлов:** 2 файла, включая `references/`; точный список и MD5 — в `manifest.json`.

#### `brand`

- **Назначение:** Формирует и поддерживает бренд-голос, визуальную идентичность, сообщения, правила использования активов и согласованность бренда.
- **Когда использовать:** Используйте при создании/обновлении брендбука, тона коммуникации, бренд-активов и проверок соответствия.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/brand/`](05_SPECIALIZED/brand/) (`SKILL.md`).
- **Исходник / лицензия:** [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), `ui-ux-pro-max-skill-main.zip`, версия репозитория 2.15.0; MIT.
- **Полный набор файлов:** 19 файлов в `references/`, `scripts/` и `templates/`; полный список и MD5 — в `manifest.json`.

#### `design`

- **Назначение:** Универсальный дизайн-workflow: айдентика, дизайн-токены, UI-стили, логотипы, презентации, баннеры, иконки и социальные визуалы.
- **Когда использовать:** Используйте для комплексной дизайн-задачи или конкретного типа визуального материала; выбирайте узкую специализацию, если её достаточно.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/design/`](05_SPECIALIZED/design/) (`SKILL.md`).
- **Исходник / лицензия:** [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), `ui-ux-pro-max-skill-main.zip`, версия репозитория 2.15.0; MIT.
- **Полный набор файлов:** 41 файл в `data/`, `references/` и `scripts/`; полный список и MD5 — в `manifest.json`.

#### `design-system`

- **Назначение:** Проектирует архитектуру дизайн-токенов, спецификации компонентов, CSS variables и систематизированные презентации.
- **Когда использовать:** Используйте при создании токенов и спецификаций для согласованного интерфейса или бренд-системы.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/design-system/`](05_SPECIALIZED/design-system/) (`SKILL.md`).
- **Исходник / лицензия:** [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), `ui-ux-pro-max-skill-main.zip`, версия репозитория 2.15.0; MIT.
- **Полный набор файлов:** 31 файл в `data/`, `references/`, `scripts/` и `templates/`; полный список и MD5 — в `manifest.json`.

#### `optimize-3d-assets`

- **Назначение:** Уменьшает размер glTF/GLB-моделей и текстур для web; описывает gltf-transform, gltfpack/meshopt, Draco, KTX2/Basis и gltfjsx.
- **Когда использовать:** Используйте перед добавлением тяжёлой 3D-модели в Three.js/R3F или если она медленно загружается.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/optimize-3d-assets/`](05_SPECIALIZED/optimize-3d-assets/) (`SKILL.md`).
- **Исходник / лицензия:** [skinnye/3d-web-pack](https://github.com/skinnye/3d-web-pack), `3d-web-pack-main.zip`; MIT (`LICENSE` сохранён в исходном ZIP).
- **Полный набор файлов:** `SKILL.md`.

#### `scaffold-3d-site`

- **Назначение:** Создаёт стартовую структуру 3D/WebGL-сайта на Vite, React, TypeScript и React Three Fiber либо вариант для Next.js.
- **Когда использовать:** Используйте только при старте нового проекта/boilerplate, а не для изменения уже существующего сайта.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/scaffold-3d-site/`](05_SPECIALIZED/scaffold-3d-site/) (`SKILL.md`).
- **Исходник / лицензия:** [skinnye/3d-web-pack](https://github.com/skinnye/3d-web-pack), `3d-web-pack-main.zip`; MIT (`LICENSE` сохранён в исходном ZIP).
- **Полный набор файлов:** `SKILL.md`.

#### `scroll-3d-scene`

- **Назначение:** Связывает прокрутку страницы и 3D-сцену через Lenis, GSAP ScrollTrigger или drei ScrollControls.
- **Когда использовать:** Используйте для scroll-driven camera moves, pinned-секций и кинематографических scroll-сцен.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/scroll-3d-scene/`](05_SPECIALIZED/scroll-3d-scene/) (`SKILL.md`).
- **Исходник / лицензия:** [skinnye/3d-web-pack](https://github.com/skinnye/3d-web-pack), `3d-web-pack-main.zip`; MIT (`LICENSE` сохранён в исходном ZIP).
- **Полный набор файлов:** `SKILL.md`.

#### `slides`

- **Назначение:** Создаёт стратегические HTML-презентации с Chart.js, дизайн-токенами, адаптивной компоновкой и структурой повествования.
- **Когда использовать:** Используйте для создания презентации или слайдов с заданной темой и числом слайдов.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/slides/`](05_SPECIALIZED/slides/) (`SKILL.md`).
- **Исходник / лицензия:** [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), `ui-ux-pro-max-skill-main.zip`, версия репозитория 2.15.0; MIT.
- **Полный набор файлов:** 6 файлов, включая `references/`; полный список и MD5 — в `manifest.json`.

#### `theme-factory`

- **Назначение:** Применяет одну из десяти готовых тем к слайдам, документам, отчётам или HTML-страницам либо создаёт новую тему.
- **Когда использовать:** Используйте, когда артефакту нужны единые цвета, шрифты и визуальные правила.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/theme-factory/`](05_SPECIALIZED/theme-factory/) (`SKILL.md`).
- **Исходник / лицензия:** [anthropics/skills](https://github.com/anthropics/skills), архив `3DWEB-NIVEL-DIOS-main.zip`; точный `SKILL.md` и 10 файлов тем совпали с upstream. Apache-2.0.
- **Полный набор файлов:** 13 файлов — `SKILL.md`, `themes/*.md`, `LICENSE.txt`, `theme-showcase.pdf`. Лицензия и PDF, на который ссылается Skill, добавлены из upstream `anthropics/skills` на commit `c82f95bc9d46711013adb11f692bcd915f559ce0`; исходный ZIP не менялся.

#### `ui-styling`

- **Назначение:** Стилизует доступные интерфейсы на shadcn/ui, Radix и Tailwind; включает responsive layout, темы, micro-interactions и визуальные canvas-артефакты.
- **Когда использовать:** Используйте для реализации компонентов/интерфейсов, Tailwind-темизации и визуальной согласованности.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/ui-styling/`](05_SPECIALIZED/ui-styling/) (`SKILL.md`).
- **Исходник / лицензия:** [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), `ui-ux-pro-max-skill-main.zip`, версия репозитория 2.15.0; MIT.
- **Полный набор файлов:** 98 файлов в `canvas-fonts/`, `references/` и `scripts/`; сохранены sidecar-лицензии шрифтов OFL. Полный список и MD5 — в `manifest.json`.

#### `ui-ux-pro-max`

- **Назначение:** Поиск по библиотеке дизайн-стилей, палитр, шрифтов, UX-рекомендаций, иконок, GSAP-пресетов, графиков и поддерживаемых стеков.
- **Когда использовать:** Используйте для проектирования, сборки, ревью или исправления web/mobile/desktop-интерфейсов и дизайн-систем.
- **Категория / путь:** `05_SPECIALIZED` · [`05_SPECIALIZED/ui-ux-pro-max/`](05_SPECIALIZED/ui-ux-pro-max/) (`SKILL.md`).
- **Исходник / лицензия:** [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), `ui-ux-pro-max-skill-main.zip`, версия **2.15.0**; MIT. Это единственная активная версия с таким именем.
- **Полный набор файлов:** 90 файлов в `data/`, `references/` и `scripts/`; полный список и MD5 — в `manifest.json`.



## Отложенные Skills и нерешённые лицензии

### `3DWEB-NIVEL-DIOS-main.zip` — 20 Skills не активированы

В README архива есть общее заявление MIT, но корневого `LICENSE` нет; README также требует проверять лицензии исходных репозиториев. Указания на исходники/условия отдельных Skills неполны, поэтому нераспознанные материалы оставлены только в исходном ZIP. Активирован только `theme-factory`, поскольку его `SKILL.md` и 10 тем побайтно совпали с `anthropics/skills`; для него приложены upstream `LICENSE.txt` и отсутствовавший `theme-showcase.pdf`.

Оставлены в архиве: `3d-portfolio-generator`, `3d-web-builder`, `3d-web-design-system`, `copywriting`, `marketing-psychology`, `3d-web-experience`, `frontend-design`, `ui-design-system`, `ui-ux-pro-max` (устаревшая отдельная версия), `senior-backend`, `senior-frontend`, `Excel Analysis`, `gsap-scroll-animations`, `file-organizer`, `threejs-react-components`, `bright-data-best-practices`, `data-feeds`, `design-mirror`, `scrape`, `search`.

Отдельные причины: `frontend-design` ссылается на `LICENSE.txt`, которого нет в ZIP; его текст отличается от текущего upstream Anthropic, поэтому лицензию нельзя автоматически перенести. `3d-web-experience` заявляет Apache-2.0 в metadata, но репозиторий-источник не предоставляет root LICENSE. Для старой версии `ui-ux-pro-max` не подтверждена лицензия/происхождение.

### `ClaudeSkills-main.zip` — 7 Skills не активированы

Архив и GitHub-репозиторий не содержат root `LICENSE`, хотя README показывает MIT badge. `NOTICE` внутри `skills/ui-ux-pro-max` воспроизводит MIT для скриптов и CSV-данных upstream Next Level Builder, но не подтверждает лицензию изменённых TPN `SKILL.md` и `references/`. В архиве оставлены без извлечения: `clarify`, `critique`, `cutting-releases`, `dependabot-pr-fixer`, `file-a-bug`, `repro` и отдельная версия `ui-ux-pro-max`.

Оригиналы обоих архивов сохранены в `99_ARCHIVES/`; материалы не удалялись. При последующем подтверждении прав их можно разобрать отдельно, не меняя текущую активную версию `ui-ux-pro-max` 2.15.0.

## Пересечения и выбор Skill

- **Ориентация по коду:** `explore` (широкое read-only исследование с подагентами), `investigate-codebase` (доказательная модель/trace/impact/verify) и `project-map` (структурная карта) частично пересекаются. Выбирайте один по типу результата; `change-with-context` использует `project-map` как зависимость для межмодульных изменений. `improve-codebase-architecture` делает архитектурный отчёт, а не заменяет точечное исследование.
- **Проектирование/реализация:** `implement` и `implement-spec` пересекаются по реализации; последний рассчитан на поток `to-spec` → `to-tickets`. `prototype` предназначен для одноразовой проверки гипотезы; `change-with-context` — для реального межмодульного изменения с проверкой контрактов.
- **Тесты и ошибки:** `tdd` задаёт тест-first процесс, `diagnosing-bugs` — диагностику сложных дефектов/замедлений, `migrate-to-shoehorn` — узкую миграцию тестовых данных. Используйте последовательно/по назначению, не как три одинаковых тестовых прохода.
- **Review и PR:** `code-review` — проверка качества и соответствия спецификации; `pr` — описание PR; `triage` — классификация/маршрутизация issues и внешних PR. Это смежные, но разные задачи.
- **Интервью/планирование:** `grill-me`, `grilling`, `grill-with-docs` и `loop-me` используют уточняющие вопросы; выберите один по требуемому результату (проверка идеи, интервью с документацией или уточнение workflow).
- **Передача контекста:** `handoff` и `claude-handoff` пересекаются; `handoff` формирует документ, `claude-handoff` передаёт работу отдельному фоновому агенту.
- **Письмо:** `writing-fragments` → `writing-beats` → `writing-shape` могут образовывать этапы одного процесса. `perfect-docs` и `writing-for-agents` — отдельные Skills для документационных систем/инструкций агентам.
- Для UI/UX выбрана одна активная версия: официальный `ui-ux-pro-max` 2.15.0. Версии из `3DWEB-NIVEL-DIOS` и `ClaudeSkills` отличаются по содержимому и остаются только в исходных ZIP; так активные имена библиотеки остаются уникальными.
- В `ui-ux-pro-max-skill-main.zip` 13 вхождений `SKILL.md`: шесть пар mirror-копий из `.claude/skills/` и `cli/assets/skills/` совпадают; добавлена одна копия каждой. У `ui-styling` сохранён полный `.claude`-каталог (98 файлов), а не меньшая CLI-копия.
- В `3DWEB-NIVEL-DIOS-main.zip` и `ClaudeSkills-main.zip` найдены материалы с отсутствующей или неподтверждённой лицензией; они не активированы и остаются в `99_ARCHIVES/`. Из NIVEL добавлен только `theme-factory`, так как он совпал с upstream Anthropic, а `LICENSE.txt` и связанный showcase восстановлены из лицензированного источника.
- `qa` и Skill с точным именем `review` в пяти новых ZIP не найдены — `code-review` не переименовывался, ничего не сочинено.

## Проверка и сохранность

- Каждый из 56 активных Skills содержит один `SKILL.md`; все исходные sidecar-файлы импортированных каталогов сохранены в той же иерархии. Точный перечень, размеры и MD5 доступны в `manifest.json`.
- CRC всех пяти новых ZIP проверен; unsafe paths, symlinks и дублированные ZIP-записи не обнаружены. Скрипты из Skills не запускались.
- MD5 пяти новых ZIP совпадает с объектами Drive; все девять исходных ZIP лежат в `99_ARCHIVES/` без перепаковки и изменения содержимого. У `theme-factory` два отсутствовавших sidecar-файла добавлены из зафиксированного upstream commit.
- В корне уже имелся Google Doc `Новый документ` с правилами для агента. Он оставлен без изменений; это не Skill и не входит в счётчик.
