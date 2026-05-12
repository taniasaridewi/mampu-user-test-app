# User Operations

A full-stack user management dashboard built with **Next.js 16**, **TypeScript**, **Ant Design 6**, and **Tailwind CSS**. Fetches and displays user data enriched with activity signals from posts and todos.

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16.x (App Router) | Framework |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Styling |
| Ant Design | 6.x | UI Components |
| SWR | 2.x | Client-side data fetching |
| Jest | 30.x | Unit testing |
| React Testing Library | 16.x | Component testing |

---

## Features

- **Users List** (`/users`) — Responsive table (desktop) and card layout (mobile)
- **Search & Filter** — Filter by name/email, filter by todo status
- **Sort** — Sort by name, pending todos, or total posts
- **Activity Signals** — Each user enriched with total posts, completed & pending todos
- **User Detail** (`/users/[id]`) — Full user profile with company and address info
- **Posts & Todos** — Collapsible posts and todo list per user
- **State Preservation** — Filter/search state preserved when navigating back from detail
- **SEO** — `generateMetadata` on detail page
- **ISR** — User data cached with 60s revalidation
- **Error Handling** — Error boundary, not-found page, loading skeletons
- **Responsive** — Mobile-first layout, no squeezed tables on small screens

---

## Installation

### Prerequisites
- Node.js 18+
- npm 9+

### Steps

```bash
# 1. Clone repository
git clone https://github.com/taniasaridewi/mampu-users-test.git
cd mampu-users-test

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — akan otomatis redirect ke `/users`.

---

## Running Tests

```bash
# Run all tests
npm test

# Run with watch mode
npm run test:watch

# Run with coverage report
npm run test:coverage
```

### Test Coverage
- `src/tests/users.test.tsx` — Users list: render, search, filter, loading, error, empty state
- `src/tests/userDetail.test.tsx` — User detail: render, posts/todos section, loading, error state

---

## Project Structure

```
mampu-users-app/
├── src/
│   ├── app/                        # Next.js App Router
│   │   ├── layout.tsx              # Root layout (header, providers)
│   │   ├── page.tsx                # Root page (redirect → /users)
│   │   ├── globals.css             # Global styles (Tailwind)
│   │   ├── providers.tsx           # SWR + Ant Design ConfigProvider
│   │   └── users/
│   │       ├── page.tsx            # /users — Server Component wrapper
│   │       └── [id]/
│   │           ├── page.tsx        # /users/[id] — User detail (Server Component)
│   │           ├── loading.tsx     # Loading skeleton
│   │           ├── error.tsx       # Error boundary
│   │           └── not-found.tsx   # 404 page
│   │
│   ├── components/                 # Reusable UI components
│   │   ├── UsersClient.tsx         # Users list (Client Component, SWR)
│   │   ├── UserTable.tsx           # Desktop table view
│   │   ├── UserMobileCard.tsx      # Mobile card view
│   │   ├── UserFilters.tsx         # Search + sort + filter controls
│   │   ├── SkeletonLoader.tsx      # Loading skeleton
│   │   ├── UserDetailCard.tsx      # User profile card
│   │   ├── UserPostsTodos.tsx      # Posts & Todos tabs (Client Component)
│   │   └── BackButton.tsx          # Back to list button
│   │
│   ├── lib/
│   │   └── api.ts                  # API endpoints + SWR fetcher
│   │
│   ├── types/
│   │   └── index.ts                # TypeScript interfaces
│   │
│   └── tests/
│       ├── users.test.tsx          # Users list unit tests
│       └── userDetail.test.tsx     # User detail unit tests
│
├── jest.config.js                  # Jest configuration
├── jest.setup.ts                   # Jest DOM matchers setup
├── jest.mocks.ts                   # Browser API mocks (matchMedia, ResizeObserver)
├── babel.config.js                 # Babel presets for Jest
├── postcss.config.mjs              # PostCSS + Tailwind v4
├── tsconfig.json                   # TypeScript config
└── package.json
```

---

## API Endpoints

Data fetched from [JSONPlaceholder](https://jsonplaceholder.typicode.com):

| Endpoint | Description |
|---|---|
| `GET /users` | All users |
| `GET /users/:id` | Single user detail |
| `GET /posts` | All posts (filtered by userId client-side) |
| `GET /todos` | All todos (filtered by userId client-side) |

---

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm test             # Run unit tests
```

---

## 👤 Author

**Tania** — [github.com/YOUR_USERNAME](https://github.com/taniasaridewi)