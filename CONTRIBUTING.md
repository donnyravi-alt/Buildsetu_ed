# Contributing to BuildSetu

## Branching
- `main` contains reviewed, stable code.
- Create task branches from the latest `main`.
- Suggested names: `feature/<name>`, `fix/<name>`, `chore/<name>`, `docs/<name>`.

## Workflow
1. Sync `main`: `git switch main && git pull origin main`.
2. Create a branch: `git switch -c feature/<name>`.
3. Make a focused change and add/update tests.
4. Review `git status` and `git diff`.
5. Run relevant tests, linting and formatting checks.
6. Commit with a descriptive message.
7. Push the branch and open a pull request into `main`.

## Commit message examples
- `feat(frontend): add onboarding screen`
- `feat(ai-ml): add inference endpoint`
- `fix(backend): validate request payload`
- `docs: update architecture overview`
- `chore: configure continuous integration`

## Pull requests
- Explain the problem and solution.
- Link related issues.
- Include test evidence.
- Call out migrations, environment changes and risks.
- Do not merge until required checks and review are complete.

## Security
Never commit `.env`, credentials, access tokens, private data or secrets.
