# Final Report - ProjectSphere SPA

## 1. Architecture Description

### 1.1 Module Structure

Project theme: **Project Management System** implemented as a React + TypeScript SPA.

```text
src/
  app/                 # Redux store + typed hooks
  core/                # shared API client + domain types
  features/
    auth/              # login flow + auth state
    dashboard/         # KPI snapshot
    projects/          # list/filter/details + async data loading
    settings/          # profile form + async validation hook
  layout/              # app shell (navigation + outlet)
  routes/              # router + protected route guard
  styles/              # global styles
```

### 1.2 Architectural Pattern

- Container/Presenter separation is used:
- Containers coordinate store/routing and side effects (examples: `src/features/projects/containers/ProjectsPage.tsx`, `src/features/auth/containers/LoginPage.tsx`).
- Presenter components remain UI-focused and reusable (examples: `src/features/projects/components/ProjectList.tsx`, `src/features/projects/components/ProjectFilters.tsx`, `src/features/auth/components/LoginForm.tsx`).
- Domain access is isolated in services (`src/features/projects/services/projectsApi.ts`) and shared API utilities (`src/core/api/client.ts`).

### 1.3 Data Flow Diagram

```mermaid
flowchart LR
  UI[Containers/Components] -->|dispatch| RTK[Redux Toolkit Store]
  RTK -->|thunk| API[projectsApi/getJson]
  API --> EXT[JSONPlaceholder API]
  EXT --> API --> RTK --> UI
  UI --> ROUTER[React Router]
  ROUTER --> GUARD[ProtectedRoute]
  GUARD --> UI
```

### 1.4 Routing Design

- Nested routes under `/app/*` via `src/routes/AppRouter.tsx`.
- Protected access through `src/routes/ProtectedRoute.tsx`.
- Lazy loading with `React.lazy` + `Suspense` for login/dashboard/projects/project details/settings pages.

## 2. Technical Justification

- **React** was selected for explicit component composition, mature ecosystem, and straightforward integration with Redux Toolkit + route-based code splitting.
- **Redux Toolkit** was selected to centralize state and asynchronous business flows with low boilerplate:
- `createSlice` for predictable state mutations.
- `createAsyncThunk` for API orchestration (`fetchProjects` in `src/features/projects/projectsSlice.ts`).
- Typed hooks in `src/app/hooks.ts` ensure strong compile-time guarantees across components.

## 3. Performance Analysis

Applied optimizations:

- Route-level lazy loading in `src/routes/AppRouter.tsx` reduces initial bundle work.
- Memoized selectors/computations:
- `useMemo` in `src/features/projects/containers/ProjectsPage.tsx` for filtered project views.
- `useMemo` in `src/features/dashboard/containers/DashboardPage.tsx` for KPI summaries.
- `useMemo` in `src/features/projects/components/ProjectStats.tsx` for aggregate counters.
- Render stabilization:
- `ProjectList` is wrapped with `memo` in `src/features/projects/components/ProjectList.tsx`.
- `useCallback` in `ProjectsPage` stabilizes filter/query handlers passed to child components.

Result: redundant recalculations and unnecessary child re-renders are reduced when unrelated state updates occur.

## 4. Test Results

Test strategy focuses on business logic and interactions:

- State logic: `authSlice`, `projectsSlice`.
- Async/domain mapping: `projectsApi`, `getJson`.
- UI interactions: `LoginForm`, `ProjectFilters`, `ProjectList`, `ProjectStats`, `ProtectedRoute`.
- Complex hook logic with async validation: `useProfileForm`.

Command used:

```bash
npm run test:coverage
```

Terminal result summary:

- Test files: **10 passed**
- Tests: **20 passed**
- Global coverage (configured scope): **53.47% statements**, **56.48% lines**

Coverage exceeds the assignment minimum requirement for unit testing presence and scope.

## 5. Deployment Plan (CI/CD Readiness)

### 5.1 Build/Run Steps

```bash
npm ci
npm run build
npm run test:coverage
npm run preview
```

### 5.2 CI/CD Pipeline

Prepared GitHub Actions workflow: `/.github/workflows/ci.yml`.

Pipeline stages:

1. Checkout source.
2. Setup Node.js 22 with npm cache.
3. Install dependencies (`npm ci`).
4. Build/type-check (`npm run build`).
5. Execute automated tests with coverage (`npm run test:coverage`).

This configuration is ready to gate pull requests and main-branch pushes for production readiness.
