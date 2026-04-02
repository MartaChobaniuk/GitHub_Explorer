# GitHub Explorer

A React + TypeScript SPA for exploring GitHub users and repositories.

## Features

- 🔍 Search GitHub users with debounced input
- 👤 View user profile and public repositories
- 📦 Browse repository details and open issues
- ⭐ Add users to favorites (persisted in localStorage)
- 🔁 Nav state persisted across page reloads (selected user, repo, last search)

## Tech Stack

- React 18 + TypeScript
- Vite
- React Router v6
- TanStack Query (React Query)

## Getting Started
```bash
npm install
npm run dev
```

## Project Structure
```
src/
├── api/          # GitHub API calls
├── app/          # Router, QueryClient
├── components/   # Shared UI (Skeleton, Pagination, ErrorState)
├── hooks/        # useFavorites, useDebouncedValue
├── pages/        # SearchPage, UserPage, RepoPage, FavoritesPage
└── types/        # TypeScript types
```

## Local Storage Keys

| Key | Value |
|-----|-------|
| `github-explorer:favorites` | List of favorite users |
| `github-explorer:selected-user` | Last opened user login |
| `github-explorer:selected-repo` | Last opened repo path |
| `github-explorer:last-search` | Last search query |