# EduNaija School Management System - Copilot Instructions

## Project Overview

Nigerian School Management System (MVP) with monorepo structure: NestJS backend (`/api`) and React frontend (`/frontend`). See `/docs/PRD.md` for full requirements.

## Architecture

```
/api        → NestJS backend (port 3000 in prod)
/frontend   → React + Vite frontend (port 3000 in dev)
/docs       → Product requirements and documentation
```

### Tech Stack

| Layer    | Technology                                                    |
| -------- | ------------------------------------------------------------- |
| Backend  | NestJS 11, TypeScript, PostgreSQL (planned), Prisma (planned) |
| Frontend | React 19, Vite 7, TanStack Router + Query, Tailwind CSS 4     |
| UI       | Mantine v7 + Mantine React Table (planned per PRD)            |

## Development Commands

```bash
# Frontend (from /frontend)
bun dev          # Start dev server on port 3000
bun build        # Production build
bun test         # Run Vitest tests
bun check        # Format + lint fix

# Backend (from /api)
bun start:dev    # Watch mode development
bun test         # Unit tests with Jest
bun test:e2e     # End-to-end tests
bun lint         # ESLint with auto-fix
```

## Frontend Patterns

### Routing (TanStack Router - Code-based)

Routes are defined in `/frontend/src/main.tsx`. Pattern for adding routes:

```tsx
// Create route with parent reference
const newRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/students',
  component: StudentList,
})
// Add to routeTree
const routeTree = rootRoute.addChildren([indexRoute, newRoute])
```

### Path Aliases

Use `@/` for imports from `src/`: `import { Header } from '@/components/Header'`

### State Management

- **Server state**: TanStack Query via `/frontend/src/integrations/tanstack-query/`
- **UI state**: React Context API (not Redux)
- Query client is injected into router context for preloading

### Component Structure

```
/frontend/src/
  components/     → Reusable UI components
  routes/         → Route components (page-level)
  integrations/   → Third-party library wrappers
```

## Backend Patterns

### NestJS Module Structure

Follow NestJS conventions with decorators:

```typescript
@Module({
  imports: [],
  controllers: [FeatureController],
  providers: [FeatureService],
})
export class FeatureModule {}
```

### Planned Data Models (Prisma)

Key entities from PRD: `Session`, `ClassLevel`, `ClassArm`, `Student`, `Staff`, `Subject`, `Assessment`, `FeeItem`, `Transaction`

## Domain-Specific Context

### Nigerian Educational System

- **Academic structure**: Sessions → Terms (1st, 2nd, 3rd)
- **Classes**: JSS 1-3, SS 1-3 with Arms (A, B, Gold)
- **Grading**: CA (Continuous Assessment) + Exam format
- **Student data**: Includes LGA/State of Origin, Genotype, Blood Group

### User Roles

Super Admin, Administrator/Principal, Teacher/Form Master, Bursar/Accountant, Parent/Student (future)

## Testing

- **Frontend**: Vitest + React Testing Library (`*.test.tsx`)
- **Backend**: Jest (`*.spec.ts`) + E2E tests in `/api/test/`

## Key Files

- `/docs/PRD.md` - Complete product requirements
- `/frontend/src/main.tsx` - Router setup and app entry
- `/frontend/vite.config.ts` - Build configuration with path aliases
- `/api/src/app.module.ts` - Backend module root
