# Kingknow Public Release Checklist

This checklist applies to each public source release. Publishing source is separate from production deployment or security certification. Current user-facing behavior is documented in [the v2 release guide](./RELEASE-GUIDE-v2.md).

## What Must Not Be Published

- `.env`, `.env.local`, `.env.production`, or any real environment file.
- AI, Yuandian, AWS, database, NextAuth, storage encryption, or other API keys.
- Local PostgreSQL data, database dumps, backup folders, or restore archives.
- Local `storage/` attachments, case files, templates uploaded by users, or archive files.
- Real matters, intakes, clients, contacts, parties, fee records, invoice requests, seal requests, audit logs, notifications, or AI settings from a running instance.

## Current Repository Policy

- `.env*` is ignored except `.env.example`.
- `storage/`, `backups/`, `outputs/`, Next build output, logs, and local caches are ignored.
- `.dockerignore` excludes local data and secrets from Docker build context.
- `prisma/seed.ts` creates only baseline system data: admin account, cause samples, stage templates, system settings, document templates, and seal configs.
- Demo matters are disabled for public release.
- AI and Yuandian API keys are not hard-coded. Runtime keys are stored in the database as encrypted `SystemSetting` values and must never be committed.

## Public Documentation and Version Boundary

- Match README, installation commands, release notes and permission descriptions to the exact tag being published; do not include unfinished development.
- Label historical reports and Word/design documents with their applicable version. Prior dependency audits are not current guarantees.
- Run a fresh production dependency audit and report unresolved findings honestly; see [SECURITY.md](../SECURITY.md).
- Verify fresh migration, seed and basic queries using a database separate from the shadow database. A successful health endpoint is not a complete deployment check.
- Exclude both `output/` and `outputs/` scratch artifacts, even if a local ignore rule does not cover one spelling. Never stage all workspace files without review.

## Before Each GitHub Publication

1. Confirm `git status --short` only contains intentional source changes.
2. Confirm tracked files do not include local data:
   ```bash
   git ls-files | rg '^(\\.env$|\\.env\\.(local|production|development|test)|backups/|outputs?/|\\.next|node_modules/)'
   git ls-files storage | rg -v '^storage/\\.gitkeep$'
   ```
   Both commands should print nothing.
3. Confirm local ignored files stay ignored:
   ```bash
   git status --ignored --short
   ```
4. Check secret-like strings by filename first:
   ```bash
   rg -n -l 'API_KEY|SECRET|TOKEN|PASSWORD|sk-|Bearer ' . -g '!node_modules' -g '!.next*' -g '!storage/**' -g '!outputs/**'
   ```
5. Run the validation chain:
   ```bash
   npm run lint
   npm run typecheck
   npm run prisma:validate
   npm run build
   ```
6. Build a clean source archive:
   ```bash
   ./scripts/create-public-archive.sh
   ```

## Local Data Reset Is Separate

Publishing to GitHub does not publish your local database or local attachments as long as ignored files are not force-added. If you want to wipe the local development database, do that only after making a private backup and confirming the action explicitly.

## 附录：首次建库命令模板（历史）

Kingknow 已公开发布，日常维护不要再次创建仓库或覆盖远端。仅在从零建立公开仓库时参考以下模板；推送前必须由你明确确认。

```bash
git remote add origin git@github.com:<your-account>/Kingknow.git
git branch -M main
git push -u origin main
```

无 SSH key 时可将第一行换成 HTTPS 地址 `https://github.com/<your-account>/Kingknow.git`。更完整的首次发布背景见[归档的发布手册](./archive/GITHUB_PUBLISHING_GUIDE.md)与[归档的体检记录](./archive/PUBLISH_READINESS_REPORT.md)。
