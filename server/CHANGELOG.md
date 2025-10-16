# Changelog

All notable changes to this project will be documented in this file.

## [6.0.0] - 2025-10-16
### Added
- Migrated server to TypeScript with strict typing and modular architecture.
- Introduced Express-based REST API with JWT authentication and refresh tokens.
- Integrated MongoDB via Mongoose, Redis caching, and Socket.io real-time channel.
- Added comprehensive middleware stack: Helmet, CORS, rate limiting, sanitization, and compression.
- Implemented structured logging with Winston and persisted log rotation.
- Added offline queue backed by Redis with cron-based replay job.
- Created services for email notifications, file uploads, cache, and token management.
- Added validation layer using Joi and reusable middleware utilities.
- Added Nodemailer integration and configurable cron jobs.
- Delivered unit and integration test scaffolding with Jest and Supertest.
- Added Dockerfile, docker-compose, PM2 ecosystem config, and environment samples.

### Changed
- Replaced legacy JavaScript implementation with modern TypeScript architecture.
- Updated project documentation and repository metadata.

### Removed
- Removed deprecated Chrome DevTools protocol adapters and Jasmine-based tests.
