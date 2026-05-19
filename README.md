# MFE Platform

## Project Overview
A scalable microfrontend platform implementing the integration of React and Vue 3 applications within a single client environment. The codebase management is built on a monorepo architecture.

## Architecture & Tech Stack
*   **Monorepo Management System:** npm workspaces + Turborepo.
*   **Microfrontend Integration:** Webpack 5 Module Federation (Run-time integration).
*   **Host Application (Shell):** React. Handles routing and orchestration of remote modules.
*   **Microfrontends (Remotes):**
    *   `profile` (React) — user data management.
    *   `dashboard` (Vue 3) — analytics and widgets panel.
*   **Backend:** Node.js with Prisma ORM.
*   **Infrastructure:** The database and related services are deployed via Docker. The Docker configuration is isolated at the repository's root level.

## Core Features
*   Dynamic loading of isolated microfrontends.
*   Shared dependencies for bundle size optimization.
*   Cross-framework communication (React <-> Vue 3).

## Repository Structure
```text
├── apps/
│   ├── host/          # React host application (Shell) [Port 3000]
│   ├── profile/       # React microfrontend [Port 3001]
│   └── dashboard/     # Vue 3 microfrontend [Port 3002]
├── packages/
│   ├── ui-kit/        # Shared UI components
│   └── shared-types/  # Shared TypeScript contracts
├── backend/           # Node.js service (Prisma)
├── docker-compose.yml # Root Docker containers configuration
├── package.json       # Root manifest (npm workspaces configuration)
└── turbo.json         # Turborepo configuration (pipelines and caching)