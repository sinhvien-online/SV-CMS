.PHONY: install dev build lint format typecheck docker-up docker-down clean

# Install dependencies
install:
	pnpm install

# Start development server
dev:
	pnpm develop

# Build for production
build:
	pnpm build

# Run linter
lint:
	pnpm lint

# Format code
format:
	pnpm format

# TypeScript type check
typecheck:
	pnpm typecheck

# Start Docker services
docker-up:
	docker compose up -d

# Stop Docker services
docker-down:
	docker compose down

# Clean build artifacts
clean:
	rm -rf dist build .cache .tmp .strapi
	rm -rf node_modules/.cache
	rm -rf *.tsbuildinfo
	rm -rf .eslintcache
