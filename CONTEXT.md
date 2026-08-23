# CMS Context & Architecture State

## Overview
- **Framework**: Strapi 5.52.0 (Port: 1337)
- **Database**: MariaDB 10.11 (`sv_cms` on port 3306) via `mysql2`
- **Role**: Content Source of Truth for sinhvien.online

## Content-Types (`src/api/`)
1. `school-level`: Cấp học (`name`, `slug`, `order`, `isActive` -> `grades`, `posts`, `documents`) — *draftAndPublish: false (Taxonomy)*
2. `grade`: Khối lớp (`name`, `slug`, `order`, `isActive` -> `schoolLevel`, `subjects`, `posts`, `documents`) — *draftAndPublish: false (Taxonomy)*
3. `subject`: Môn học (`name`, `slug`, `icon`, `color`, `order`, `isActive` -> `grades`, `posts`, `documents`) — *draftAndPublish: false (Taxonomy)*
4. `post`: Bài viết (`title`, `slug`, `content`, `excerpt`, `cover`, `authorName`, `readingTime`, `tags`, `metaTitle`, `metaDescription`, `canonicalUrl`, `isIndexable`, `featured`, `viewCount` -> `schoolLevel`, `grade`, `subject`) — *draftAndPublish: true*
5. `document`: Tài liệu (`title`, `slug`, `description`, `file`, `fileType`, `fileSize`, `authorName`, `downloadCount`, `isFeatured` -> `schoolLevel`, `grade`, `subject`) — *draftAndPublish: true*

## Cache Invalidation Webhook (`src/index.ts`)
- Database lifecycle subscriber on `afterCreate`, `afterUpdate`, `afterDelete` for all educational models.
- Sends `POST ${REVALIDATE_URL}/api/revalidate` with `{ event, model, slug, id, tags, timestamp }` and header `x-revalidate-secret: ${REVALIDATE_SECRET}`.
- Cache tags: `posts`, `documents`, `categories`, `taxonomy`, `blog`, `feed`.

## Database & Env
- Connection: `DATABASE_CLIENT=mysql`, `DATABASE_NAME=sv_cms`, `DATABASE_USERNAME=sv_cms`, `DATABASE_PASSWORD=sv_cms_secret`
- Seed Script: `pnpm db:seed` (`scripts/seed.ts`) populates school levels, grades, subjects, posts, and documents.
