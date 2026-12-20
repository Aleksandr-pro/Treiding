# Skills installed for Vector

Project-local skills are stored here so they travel with the repository and can be reviewed. They are reference material for the coding agent, not runtime dependencies of the Android APK. Only skills relevant to the current native Android port were selected from the user's Google Drive `AI Coding Skills` library; the full 56-skill catalog was not copied wholesale.

| Skill | Why selected | Installed files |
|---|---|---|
| `investigate-codebase` | Trace and compare the Next.js prototype with the native port | `SKILL.md`, references, assets, agent metadata |
| `codebase-design` | Keep market-data, analytics, and UI modules behind testable interfaces | `SKILL.md`, deepening/design references, agent metadata |
| `implement` | Practical implementation workflow | `SKILL.md`, agent metadata |
| `tdd` | Build regression tests for analytics and data parsing | `SKILL.md`, testing/mocking references, agent metadata |
| `code-review` | Final independent diff and behavior review | `SKILL.md`, agent metadata |
| `domain-modeling` | Keep market-data and simulation terms precise | `SKILL.md`, ADR/glossary templates, agent metadata |
| `ui-ux-pro-max` | Native mobile dashboard and Jetpack Compose guidance | Full skill: `SKILL.md`, data, references, scripts, fixtures |

## Sources and license notes

The archive MD5 values below were checked against the inventory in Drive before extraction. Archive paths were checked for traversal entries and symlinks; only the selected skill directories were extracted. Original Drive archives were not changed.

- `skills-main.zip` — `50420467b10a36e46d7d9acabee9eb5c`; MIT license retained as `LICENSE-Matt-Pocock-MIT.txt`.
- `agent-skills-main.zip` — `2f4fe32975ca3dd89c4db8774e8ea988`; MIT license retained in `investigate-codebase/LICENSE-MIT.txt`.
- `ui-ux-pro-max-skill-main.zip` — `9b0328e69923d2757cf519ee47da0800`; MIT license retained in `ui-ux-pro-max/LICENSE-MIT.txt`.

Skills are read and applied only where relevant. Their contents do not override Arena/system instructions, user requirements, project constraints, or safety rules. Their scripts are not dependencies of Vector; inspect a script before running it and keep outputs inside the intended project directory.
