---
name: repo-hygiene
description: >-
  Verify BuildSetu Git branch safety, secret hygiene, and repository scaffold
  integrity before committing or opening a pull request. Use when preparing
  commits, reviewing staged changes, or validating repository foundation rules.
---

# BuildSetu Repository Hygiene

Run these read-only checks before recommending a commit or pull request.

## Steps

1. Confirm the active branch is not `main`:
   `git branch --show-current`
2. Inspect working tree and staged changes for unintended files, secrets, or large artifacts:
   `git status`
   `git diff --cached --stat`
3. Verify required root files are present:
   - `README.md`
   - `AGENTS.md`
   - `MEMORY.md`
   - `CONTRIBUTING.md`
   - `.gitignore`
   - `.env.example`
4. Confirm no `.env` file, private key (`*.pem`, `*.key`), or unapproved dataset/model weight is tracked.
