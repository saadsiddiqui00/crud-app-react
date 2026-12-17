# 📦 CRUD App (React)

![CI](https://github.com/saadsiddiqui00/-CRUD-App-React-/actions/workflows/ci.yml/badge.svg)

A React app to manage a list of items with full CRUD operations (Create, Read, Update, Delete).
The app is covered by automated tests that run on every push with GitHub Actions.

## Features
- Add new items (empty names and duplicates are not allowed)
- Edit existing items
- Delete items
- Search the list
- Items are saved in the browser (localStorage), so they are still there after a reload

## Tests
8 automated tests with **Vitest** and **React Testing Library**, written from the user's point of view:

| Test | What it checks |
|---|---|
| shows an empty state at the start | The empty message is visible |
| adds a new item | A new item appears and the counter goes up |
| shows an error for an empty name | Validation message for empty input |
| does not add the same item twice | Duplicate check (also for different upper/lower case) |
| edits an item | The new name replaces the old one |
| deletes an item | The item disappears |
| filters items with the search box | Search shows only matching items |
| keeps items after a reload | Data is saved in localStorage |

## How to run

```bash
npm install
npm run dev     # start the app
npm test        # run the tests
npm run build   # production build
```

## Tools
React · Vite · Vitest · React Testing Library · GitHub Actions (CI)
