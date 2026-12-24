# Agent Cooperation & Repository Foundation

This document defines how AI coding assistants and human contributors cooperate safely in **BuildSetu** without overwriting each other's work or violating component boundaries.

---

## 1. Antigravity Discovery & Configuration

Antigravity automatically discovers workspace customizations from the following repository paths:

| Path | Purpose | Loading Behavior |
| :--- | :--- | :--- |
| `AGENTS.md` | Central project rules & Git safety | Always active at repository root |
| `.agents/rules/*.md` | Scoped workspace rules (e.g., `component-boundaries.md`) | Discovered from `.agents/rules/` |
| `.agents/skills/<name>/SKILL.md` | Reusable workflows & runbooks (e.g., `repo-hygiene`) | Progressive disclosure via `name` and `description` |

> **Note:** `.antigravity/` is retained as a placeholder directory from the initial scaffold and is **not** automatically discovered by Antigravity. Do not duplicate or contradict `AGENTS.md` inside `.agents/rules/`.

---

## 2. Multi-Agent Ecosystem & Cooperation Protocol

| Tool | Intended Responsibility | Local Availability | Project Config |
| :--- | :--- | :--- | :--- |
| **GSD** | Milestone planning & task decomposition | Not installed locally | Not configured |
| **Roo Code** | Scoped implementation tasks in IDE | Installed (`rooveterinaryinc.roo-cline-3.54.0`) | Not configured |
| **Ralph Loop** | Bounded implementation/test iterations | Not installed locally | Not configured |
| **CodeRabbit** | Independent PR & code review | Local CLI: not installed; GitHub App: status not verifiable locally (check GitHub repo settings) | Not configured (no `.coderabbit.yaml`) |

### Non-Overlapping Cooperation Rules

1. **Single-writer per file/component:** Never run two agents editing the same directory or file simultaneously.
2. **Branch & worktree isolation:** Assign each agent or task its own branch (`feature/<name>`, `fix/<name>`, `chore/<name>`, `docs/<name>`) and, for parallel work, an isolated Git worktree (`git worktree add`).
3. **Clear handoffs:**
   - **Planning (GSD / Architect):** Define non-overlapping file scopes and acceptance criteria before implementation starts.
   - **Implementation (Roo Code / Antigravity):** Implement within the assigned component (`frontend/`, `backend/`, `ai-ml/`, `database/`, or `infrastructure/`).
   - **Verification (Ralph Loop / Test Runner):** Run bounded test/lint iterations with explicit exit criteria.
   - **Review (CodeRabbit / Human):** Review Pull Requests targeting `main`; never merge without passing CI and review.

---

## 3. AI/ML Architecture Preservation & Recommendations

The `ai-ml/` directory preserves strict separation across:
- `ai-ml/models/`
- `ai-ml/datasets/`
- `ai-ml/training/`
- `ai-ml/inference/`
- `ai-ml/evaluation/`

### Recommended Standards (To Adopt When Stack Is Approved)

- **Dependency management:** Isolate AI/ML dependencies (e.g., `ai-ml/pyproject.toml` with `uv` or `venv`) from `backend/` dependencies.
- **Model versioning:** Store trained weights outside Git (object storage or Git LFS via `.gitattributes`); never commit raw weights or private datasets.
- **Model cards:** Require a model card in `ai-ml/models/` documenting architecture, training data, intended use, limitations, and metrics.
- **Evaluation:** Define reproducible benchmark scripts and acceptance thresholds in `ai-ml/evaluation/` before promoting models.
- **Inference interfaces:** Expose `ai-ml/inference/` through explicit, versioned API/service contracts rather than importing training code into `backend/`.

---

## 4. GitHub Foundation Recommendations

- **Branch protection on `main`:** Require Pull Requests, at least one approving review, and passing `CI` status checks; disallow force-pushes and direct pushes.
- **CI expansion (`.github/workflows/ci.yml`):** Keep `permissions: contents: read` and add markdown/YAML linting, secret scanning (e.g., Gitleaks), and stack-specific test/lint jobs as components are initialized.
- **Governance:** Add `.github/CODEOWNERS` and a `LICENSE` file before opening external contributions.
