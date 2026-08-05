# Playground project — will never go into production

# Working agreements

- Never start the dev server yourself (`pnpm dev`, `wrangler dev`, etc.). The user runs it themselves. Use one-shot checks (`wrangler types`, `tsc --noEmit`, etc.) to validate changes instead.
- Don't auto-save to the memory system. Only write memory files if the user explicitly asks you to remember something.
- Typecheck: `pnpm typecheck` from the repo root (fans out to every package via `pnpm -F '*' typecheck`). Per-package: `pnpm --filter @repo/server typecheck` (`tsc --noEmit`) or `pnpm --filter client typecheck` (`tsc -b`).
