# TodoFace — Full-Stack Todo App

A full-stack Todo application built for **Assignment 4 (Devscale Full-Stack JavaScript Bootcamp Batch 13)** using TanStack Start, Drizzle ORM, and SQLite/Turso.

**Live Demo:** [https://app-todo-sigma.vercel.app/](https://app-todo-sigma.vercel.app/)

## Features

- **Dashboard Overview (`/`):** Displays total open and completed todo counts along with the 3 most recent tasks.
- **Todos Management (`/todos`):** Full list of todos with create, mark as completed, and delete actions.
- **Todo Detail (`/todos/:todoId`):** Dedicated detail view showing task ID, status, title, content, and delete action.
- **Full-Stack CRUD:** Powered by TanStack Start `createServerFn` and route `loader`.

## Tech Stack

- **Runtime & Package Manager:** [Bun](https://bun.sh/)
- **Framework:** [TanStack Start](https://tanstack.com/start) & [TanStack Router](https://tanstack.com/router) (file-based routing)
- **Database & ORM:** SQLite / [Turso](https://turso.tech/) with [Drizzle ORM](https://orm.drizzle.team/) (`@libsql/client/web`)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Linting & Formatting:** [Biome](https://biomejs.dev/)
- **Deployment:** [Vercel](https://vercel.com/)

## Getting Started

1. **Install dependencies:**
   ```bash
   bun install
