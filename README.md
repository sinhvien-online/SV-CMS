# 🎓 cms — Strapi CMS

**cms** là hệ thống quản lý nội dung (CMS) giáo dục được xây dựng trên [Strapi](https://strapi.io/) v5 - headless CMS hàng đầu. Hệ thống cung cấp nền tảng quản lý nội dung cho các cấp học, lớp học, môn học và bài viết giáo dục.

## 📋 Yêu cầu hệ thống

- **Node.js**: >= 20.0.0 (xem `.nvmrc`)
- **pnpm**: >= 9.0.0
- **Docker** (tùy chọn): cho môi trường production
- **PostgreSQL** (tùy chọn): cho production, mặc định dùng SQLite cho development

## 🚀 Bắt đầu nhanh

### 1. Clone và cài đặt

```bash
git clone <repo-url> sv-cms
cd sv-cms
nvm use           # Sử dụng đúng Node version từ .nvmrc
pnpm install      # Cài đặt dependencies
```

### 2. Cấu hình môi trường

```bash
cp .env.example .env
# Edit .env với các giá trị phù hợp
```

### 3. Khởi động development

```bash
pnpm develop     # Khởi động Strapi với auto-reload
# hoặc
pnpm dev         # alias
```

Truy cập Admin Panel tại: [http://localhost:1337/admin](http://localhost:1337/admin)

## 📁 Cấu trúc dự án

```
sv-cms/
├── .github/workflows/    # CI/CD pipelines
├── .husky/               # Git hooks (lint-staged, commitlint)
├── config/               # Strapi configuration
│   ├── admin.ts
│   ├── api.ts
│   ├── database.ts
│   ├── middlewares.ts
│   ├── plugins.ts
│   └── server.ts
├── scripts/              # Utility scripts
│   └── seed.ts           # Database seeder
├── src/
│   ├── admin/            # Admin panel customization
│   ├── api/              # API content types
│   │   └── education/    # Education content types
│   │       ├── school-level/
│   │       ├── grade/
│   │       ├── subject/
│   │       └── post/
│   ├── extensions/       # Plugin extensions
│   └── index.ts          # Strapi entry point
├── public/uploads/       # Uploaded files
├── database/             # Database migrations
├── .env.example          # Environment template
├── .eslintrc.json        # ESLint configuration
├── .prettierrc           # Prettier configuration
├── commitlint.config.js  # Commit convention rules
├── Dockerfile            # Multi-stage Docker build
├── docker-compose.yml    # Docker services (Strapi + PostgreSQL + pgAdmin)
├── Makefile              # Common commands
└── tsconfig.json         # TypeScript configuration
```

## 🛠️ Development Scripts

| Script           | Mô tả                                        |
| ---------------- | -------------------------------------------- |
| `pnpm develop`   | Khởi động development server với auto-reload |
| `pnpm build`     | Build admin panel cho production             |
| `pnpm start`     | Khởi động production server                  |
| `pnpm lint`      | Kiểm tra code với ESLint                     |
| `pnpm format`    | Format code với Prettier                     |
| `pnpm typecheck` | Kiểm tra TypeScript types                    |
| `pnpm db:seed`   | Seed database với dữ liệu mẫu                |
| `pnpm strapi`    | Strapi CLI                                   |

### Makefile

```bash
make install      # pnpm install
make dev          # pnpm develop
make build        # pnpm build
make lint         # pnpm lint
make format       # pnpm format
make typecheck    # pnpm typecheck
make clean        # Dọn dẹp build artifacts
```

## 🐳 Docker

### Development với Docker

```bash
# Khởi động tất cả services
docker compose up -d

# Xem logs
docker compose logs -f

# Dừng services
docker compose down
```

### Services

| Service    | Port | Mô tả               |
| ---------- | ---- | ------------------- |
| Strapi     | 1337 | CMS Application     |
| PostgreSQL | 5432 | Database            |
| pgAdmin    | 5050 | Database Management |

### Production Build

```bash
docker build -t sv-cms:latest .
docker run -p 1337:1337 --env-file .env sv-cms:latest
```

## ✅ Code Quality

### Commit Convention

Dự án sử dụng [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add new feature
fix: correct a bug
docs: update documentation
style: code formatting
refactor: code restructuring
test: add tests
chore: maintenance tasks
ci: CI/CD changes
```

### Pre-commit Hooks

- **lint-staged**: Tự động chạy ESLint và Prettier trên các file staged
- **commitlint**: Kiểm tra commit message theo conventional commits

## ☁️ CI/CD

### GitHub Actions

- **CI** (`.github/workflows/ci.yml`): Chạy trên mỗi push/PR vào `main` và `develop`
  - Lint & Format check
  - TypeScript type check
  - Build
- **Deploy** (`.github/workflows/deploy.yml`): Chạy khi push vào `main` hoặc manual trigger
  - Placeholder - cần cấu hình theo infrastructure của bạn

## 🚢 Deployment

### Strapi Cloud

```bash
pnpm deploy
```

### Manual Deployment

1. Build ứng dụng:

   ```bash
   pnpm build
   ```

2. Cấu hình environment variables trên server

3. Khởi động:
   ```bash
   NODE_ENV=production pnpm start
   ```

### Docker Deployment

Xem hướng dẫn ở phần [Docker](#docker).

## 🔒 Environment Variables

Xem `.env.example` cho danh sách đầy đủ các biến môi trường.

### Các biến bắt buộc

| Variable              | Mô tả                                      |
| --------------------- | ------------------------------------------ |
| `APP_KEYS`            | Application keys (4 keys, comma-separated) |
| `API_TOKEN_SALT`      | Salt cho API tokens                        |
| `ADMIN_JWT_SECRET`    | Secret cho admin JWT                       |
| `TRANSFER_TOKEN_SALT` | Salt cho transfer tokens                   |
| `JWT_SECRET`          | JWT secret                                 |
| `ENCRYPTION_KEY`      | Encryption key                             |

## 📚 API Content Types

### Education Module

- **School Level** (`school-level`): Cấp học (Tiểu học, THCS, THPT, Đại học)
- **Grade** (`grade`): Lớp học / Ngành học
- **Subject** (`subject`): Môn học
- **Post** (`post`): Bài viết giáo dục

## 📄 License

[MIT](LICENSE)
