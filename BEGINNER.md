# Beginner Guide

## What this project is

This repository contains a React + TypeScript + Vite website for course resources and campus events.

- App source: `my-app/`
- Main framework: React
- Build tool: Vite
- Styling: Tailwind CSS
- Routing: `react-router-dom`

## Folder structure

- `my-app/src/App.tsx`: main routes and most page content
- `my-app/src/pages/`: standalone pages like login and events
- `my-app/src/components/`: reusable UI blocks
- `my-app/src/context/`: authentication state
- `my-app/public/`: static files copied into the final build

## How to run locally

1. Open a terminal in the repository root.
2. Move into the app folder:

```powershell
cd my-app
```

3. Install dependencies:

```powershell
npm install
```

4. Start the dev server:

```powershell
npm run dev
```

5. Open the local URL shown in the terminal.

## How login works

This project currently uses a simple frontend-only login state.

- Any non-empty email and password will log in.
- Login state is stored in browser local storage.
- There is no real backend or database yet.

## How uploads work

Uploads are also frontend-only right now.

- Files are stored in browser memory during the session.
- They are not sent to a server.
- Refreshing or changing browser/device can remove uploaded items.

If you want real uploads later, you will need a backend or a storage service like Supabase, Firebase, Appwrite, or Cloudinary.

## Best platform for this project

Netlify is the better choice for this repository right now.

Why:

- This is a static Vite app.
- The repository already includes SPA redirect support with `my-app/public/_redirects`.
- Netlify handles React Router static hosting very cleanly.
- The repo now also includes `netlify.toml`, so deployment settings are automatic.

Vercel can also deploy it, but Netlify is simpler for this exact structure.

## Deploy to Netlify

### Option 1: Deploy from GitHub

1. Push this repository to GitHub.
2. Sign in to Netlify.
3. Click `Add new site` -> `Import an existing project`.
4. Choose your GitHub repository.
5. Netlify should read `netlify.toml` automatically.
6. Click deploy.

If Netlify asks manually, use:

- Base directory: `my-app`
- Build command: `npm run build`
- Publish directory: `dist`

## Deploy to Vercel if needed

If you prefer Vercel, set:

- Root directory: `my-app`
- Build command: `npm run build`
- Output directory: `dist`

You would also need SPA rewrite support in Vercel settings or a `vercel.json` file.

## What should not go to GitHub

These files/folders should stay untracked:

- `node_modules/`
- `dist/`
- `.env`
- local editor folders like `.vscode/`

The root `.gitignore` already covers these.

## Current limitations

- Large amount of page content is inside `my-app/src/App.tsx`
- Authentication is mock-only
- Uploads are mock-only
- Event data is hardcoded
- No database or admin panel exists yet

## Good next steps for a beginner

1. Split `App.tsx` into smaller page and component files.
2. Add real authentication.
3. Add a database for events and uploaded study materials.
4. Add form validation.
5. Add a logout button in the UI.
6. Add tests for important pages.
