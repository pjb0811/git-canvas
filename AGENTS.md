## Status

Package tooling is set up; no components exist yet. The package is not published to npm.

## Commands

Use the pnpm version pinned by `packageManager` in `package.json` (`corepack enable` picks it up).

```bash
pnpm install
pnpm lint          # ESLint
pnpm check-types   # tsc -b
pnpm test          # Vitest (jsdom)
pnpm test:watch    # Vitest in watch mode
pnpm test:coverage # Vitest with a coverage report in coverage/
pnpm build         # tsc -b, then tsdown into dist/
pnpm format        # Prettier
pnpm format:check  # Prettier, without writing
pnpm storybook     # Storybook on port 6006
pnpm build-storybook # static Storybook into storybook-static/
pnpm changeset     # add a changeset for a user-facing change
```

CI (`.github/workflows/ci.yml`) runs lint, type check, test and build on every pull request.

## Structure

- `src/index.ts`: the public API barrel. Export every public component and type from here.
- `src/model/`: the public data types (commits, refs, diffs, repository state) and `fixtures.ts`, sample data for tests that is not exported.
- `src/**/*.test.{ts,tsx}`: tests, next to the code they cover. `vitest.setup.ts` registers the jest-dom matchers and cleans up after each test.
- `stories/` and `.storybook/`: Storybook stories and setup. Stories take their data from `src/model/fixtures.ts`. The theme toolbar only switches the canvas `color-scheme`.
- `src/style.css`: the Tailwind v4 stylesheet, built to `dist/style.css` and exported as `@jbpark/git-canvas/style.css`. It leaves out Tailwind's preflight so it does not reset the host page.
- `tsdown.config.ts`: the ESM build with type declarations and CSS extraction.

## Comments

Write comments for someone reading the code now: say what the code does first, give a reason only when the code alone would invite the wrong change (as a present-tense constraint), and replace history with an issue number such as `(#N)`. The full rules and examples are in section "C. 주석 작성" of the shared `coding-style` skill.

## Shared skills

Procedures shared by every pjb0811 repository are global Claude Code skills in the public repository [`pjb0811/skills`](https://github.com/pjb0811/skills), and the shared decisions are in its [`global/CLAUDE.md`](https://github.com/pjb0811/skills/blob/main/global/CLAUDE.md). Agents without them installed follow the summaries in this file.

| Skill                                 | Use                                                                                                                                                                                                                                                                |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `commit`, `pr`, `issue`               | Commit messages, PR and issue bodies                                                                                                                                                                                                                               |
| `coding-style`                        | Conventions, renames, comments (C), boolean names (D), braces (E), subcomponent file layout (F), blank lines (G), order of code inside a component (H), feature subfolders (I), long class lists (J), functions, exports and types (K), what to clean up first (L) |
| `changesets-release`, `publish-check` | Release flow and pre-release checks                                                                                                                                                                                                                                |
| `shared-library-first`                | Reusable UI goes to ui-kit and hooks to use-hooks first                                                                                                                                                                                                            |
| `ref-verification`                    | Read repository state from git refs, not the worktree                                                                                                                                                                                                              |
| `repo-settings`                       | Align the repository's GitHub settings (merge methods, auto-merge, default-branch ruleset) with the standard                                                                                                                                                       |

### Commit messages

- `type(scope): summary`: English imperative, lowercase start, no period, no gitmoji.
- Add a scope only when the change stays in one area. Never use the branch name.
- A breaking change puts `!` after the type or scope (`refactor(api)!: …`).
- The body is `-` bullets saying concretely what changed; for a breaking change, what breaks and what replaces it.
- No trailers such as `Co-Authored-By`.
