# SV-CMS Context

## 1. Overview & Tech Stack
- **Service**: Strapi Headless CMS v5.52.0 (Port 1337)
- **Database**: MariaDB 10.11 (`sv_cms` via 127.0.0.1:3306)
- **Branch**: `dev` (deployed on server `beta-nnc: 36.50.55.218:2503`)
- **Domain**: https://cms.sinhvien.online

## 2. Content-Types & Taxonomy
- `school-level`: `draftAndPublish: false`, fields: `name`, `slug (uid)`, `description`, `order`, `isActive`, relations: `grades`, `posts`, `documents`.
- `grade`: `draftAndPublish: false`, fields: `name`, `slug (uid)`, `order`, `isActive`, relations: `schoolLevel`, `subjects`, `posts`, `documents`.
- `subject`: `draftAndPublish: false`, fields: `name`, `slug (uid)`, `icon`, `order`, `isActive`, relations: `grades`, `posts`, `documents`.
- `post`: `draftAndPublish: true`, fields: `title`, `slug (uid)`, `content`, `excerpt`, `readingTime`, `authorName`, `canonicalUrl`, `isIndexable`, `tags`, `metaTitle`, `metaDescription`, relations: `cover`, `schoolLevel`, `grade`, `subject`.
- `document`: `draftAndPublish: true`, fields: `title`, `slug (uid)`, `description`, `fileType`, `authorName`, `downloadCount`, `isFeatured`, relations: `file`, `schoolLevel`, `grade`, `subject`.

## 3. Automation, Bootstrap & Permissions
- **Public API Read**: Auto-granted in `src/index.ts` bootstrap for `school-level`, `grade`, `subject`, `post`, `document`.
- **Auto-seed**: Seeds educational levels (`Tiểu học`, `Trung học cơ sở`, `Trung học phổ thông`, `Đại học & Luyện thi`) on initial empty boot.
- **Cache Invalidation**: Lifecycle subscribers on all 5 collections trigger `POST ${REVALIDATE_URL}/api/revalidate` with Cache Tags (`posts`, `documents`, `categories`, `taxonomy`, `blog`) and header `x-revalidate-secret`.

## 4. Tests & CI/CD
- **Test Runner**: Vitest (`pnpm test` -> `tests/schema.test.ts`). 5/5 tests passing.
- **CI Workflow**: `.github/workflows/ci.yml` (Lint, Typecheck, Unit Tests on push/PR).
