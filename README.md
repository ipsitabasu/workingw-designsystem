# WorkingW · Mini Jira

A small Jira-style issue tracker built with the [Atlassian Design System](https://atlassian.design/) (Atlaskit). Frontend-only; data persists to `localStorage`.

## Stack

- Vite + React 18 + TypeScript
- Atlaskit components: `page-layout`, `atlassian-navigation`, `side-navigation`, `dynamic-table`, `lozenge`, `avatar`, `modal-dialog`, `form`, `textfield`, `textarea`, `select`, `inline-edit`, `comment`, `empty-state`, `button`
- `@atlaskit/pragmatic-drag-and-drop` for board drag-and-drop
- Zustand (with `persist`) for state
- React Router for routing

## Run

```bash
npm install --legacy-peer-deps
npm run dev
```

Open http://localhost:5173.

## Features

- **Board** — issues grouped by status; drag cards between columns to update status.
- **Backlog** — sortable Atlaskit `DynamicTable` with status lozenges and assignee avatars; click a row for detail.
- **Issue detail** — inline-edit title and description; right-rail metadata (status, priority, assignee, reporter); comments thread.
- **Create** — primary button in the top nav opens a modal with a full Atlaskit form.

## Persistence

State is persisted to `localStorage` under the key `mini-jira-v1`. Clear that key to reset to seed data.

## Layout

```
src/
  main.tsx
  App.tsx
  routes/
    BoardPage.tsx
    BacklogPage.tsx
    IssuePage.tsx
  components/
    AppTopNav.tsx
    AppSideNav.tsx
    IssueCard.tsx
    StatusLozenge.tsx
    CreateIssueModal.tsx
    CommentList.tsx
  data/
    types.ts
    seed.ts
    store.ts
```
