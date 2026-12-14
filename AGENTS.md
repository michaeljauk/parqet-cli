## Stack migration: next time you touch this repo

Do these steps with your next change here. Each step is small and can go into its own PR.

1. Upgrade TypeScript from 5 to the newest stable release (7) with a TS 7-ready tsconfig.
2. Lint with oxlint and type-aware rules (`oxlint-tsgolint`).
3. Format with oxfmt.
4. Set `engines.node` to the oldest supported Node LTS (today 22); the build targets Node and tests run on Bun. Test that floor and the newest Node in CI.
5. Move knip and dependency-cruiser from warn mode to blocking in `.github/workflows/ci.yml`
   after two weeks in warn mode with fewer than 10 percent false positives.

Note: `bun.lock` is committed and osv-scanner reads it. The workflows run `bun install --frozen-lockfile`, so CI fails when the lockfile is out of date. Commit `bun.lock` with every dependency change.
