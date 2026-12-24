# Antigravity Workspace Customizations

This directory (`.agents/`) is the active workspace customization root discovered by Antigravity.

## What Antigravity Discovers Automatically

1. **Root & Directory Rules:** `AGENTS.md` (and `GEMINI.md` if present) at the repository root and along any subdirectory path.
2. **Workspace Rules:** `.agents/rules/*.md`
3. **Workspace Skills:** `.agents/skills/<skill-name>/SKILL.md` (progressive disclosure; requires `name` and `description` YAML frontmatter).

## Note on `.antigravity/`

The `.antigravity/` directory in this repository contains human-readable placeholder notes only and is **not** an automatic Antigravity discovery path. Keep `AGENTS.md` as the central project instruction file and place active Antigravity rules and skills here under `.agents/`.
