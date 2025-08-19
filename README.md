## Mini Event Manager (Turborepo + Next.js + pnpm)

This repository is a minimal Turborepo monorepo using pnpm workspaces with a Next.js (App Router) app styled with Tailwind CSS.

### How to run

1. Install pnpm if not installed:
```
npm i -g pnpm
```

2. Change into the monorepo folder and install dependencies:
```
cd Pycray
pnpm install
```

3. Start dev servers (from the `Pycray` folder):
```
pnpm dev
```

The web app will run on `http://localhost:3000`.

### App and page path

- App: `apps/web`
- Page: `http://localhost:3000/events` (implemented at `apps/web/app/events/page.tsx`)

### Notes / Assumptions

- Client-side only; no API routes or database.
- State handled via `useState` with optional localStorage persistence and a search box.
- Tech stack: Turborepo, pnpm, Next.js (App Router), TypeScript, Tailwind CSS.

### Screenshot
[screen-capture.webm](https://github.com/user-attachments/assets/b2a063a9-f58b-4562-bcec-80112933d8f8)




