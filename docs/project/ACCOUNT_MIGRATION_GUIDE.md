# BuildSetu — Account Migration Guide

> **Purpose:** Step-by-step instructions to switch Google/Antigravity accounts and resume BuildSetu / SkillBridge AI development without losing repository context.

---

## 1. What Transfers Automatically vs. What Does NOT

### Transfers Automatically (Stored in Local Repo / Git)
- All source, documentation, requirements, architecture, research, and roadmap files.
- `AGENTS.md`, `MEMORY.md`, `.agents/rules/`, `.agents/skills/`.
- Local Git branches (`main`, `docs/product-architecture`) and uncommitted working-tree edits.

### Does NOT Transfer Automatically (Must Be Re-Verified on New Account)
- **Antigravity chat history** (tied to the previous Google account session).
- **Google/Antigravity sign-in & quota/plan settings.**
- **MCP server / plugin OAuth tokens** (e.g., `github` MCP authentication, `data-agent-kit-plugin` GCP auth if used).
- **GitHub push/PR credentials** (Windows Credential Manager / GitHub CLI / SSH keys if switching GitHub accounts too).
- **Local VS Code extensions** (stay on the machine unless switching OS user profiles; verify via `code --list-extensions`).
- **Local `.env` files** (ignored by `.gitignore`; copy `.env.example` to `.env` if setting up a new machine).

---

## 2. Step-by-Step Re-Onboarding Checklist

1. **Reopen Local Repository:**
   - Open `c:\Users\donny\Downloads\BuildSetu_GitHub_Scaffold` (or `BuildSetu/`) in Antigravity / VS Code.
2. **Verify Git State (Read-Only First):**
   - Run `git -C BuildSetu branch --show-current` → expect `docs/product-architecture`.
   - Run `git -C BuildSetu status` → verify uncommitted docs are intact.
3. **Verify GitHub Access:**
   - Run `git -C BuildSetu ls-remote origin` to confirm fetch access to `https://github.com/donnyravi-alt/Buildsetu_ed.git`.
   - Check GitHub MCP / `gh auth status` if creating PRs via an assistant.
4. **Verify Extensions & Tools:**
   - Confirm Antigravity (`google.google-antigravity`) and Roo Code (`rooveterinaryinc.roo-cline`) are enabled in VS Code.
   - Do not assume GSD, Ralph Loop, or CodeRabbit CLI are installed unless verified locally.
5. **Verify Antigravity Instructions & Skills:**
   - Confirm `AGENTS.md`, `.agents/rules/component-boundaries.md`, and `.agents/skills/repo-hygiene/SKILL.md` are present.
6. **Verify MCP / Plugin Integrations:**
   - Re-authenticate any required MCP servers or plugins under the new account if prompted.
7. **Resume Current Phase:**
   - Read `AGENTS.md`, `MEMORY.md`, `docs/project/PROJECT_CONTEXT.md`, and `docs/project/DEVELOPMENT_STATE.md`, then resume from the **Exact Next Task**.
