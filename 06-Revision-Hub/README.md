# Revision Hub Dashboard

A standalone React application for reading the Full Stack Engineering Lab's revision material. It keeps the original learning projects in place and synchronizes only manifest-listed revision files at build time.

## Features

- Five repository learning tracks with module and revision navigation
- Markdown reading with GitHub-flavored tables and lists, sanitized rendering, a generated table of contents, and syntax-highlighted code with copy buttons
- Existing JSX revision pages displayed as source, with links to their original GitHub files rather than imported into a different Vite project
- Full-content search with track, format, and coverage filters (`Ctrl+K` / `⌘K`, arrows, Enter)
- Bookmarks, recently viewed pages, and theme preference stored in the current browser
- Responsive sidebar/drawer and reading layout
- Partial revision notes are visibly labeled

## Technology

React 18, Vite 5, React Router 6, React Markdown, remark-gfm, rehype-sanitize, Prism syntax highlighting, Lucide React, and plain CSS.

## Local setup

From the repository root:

```bash
cd 06-Revision-Hub
npm install
npm run dev
```

Vite serves the app locally. The application is independent from the existing React exercises and has no backend or database.

## Content sync

`npm run sync:content` reads `../revision-manifest.json`, validates paths and supported file types, checks that every referenced file is readable, then copies only those `.md`, `.jsx`, or `.js` revision entries into `public/content/`. It creates `public/content/index.json` for the app. Unsafe paths and unresolved entries fail the command. No source files, `.env` files, dependencies, or unrelated project files are copied.

`npm run build` automatically runs content sync first. Generated content and `dist/` are build outputs and are ignored by Git.

The normalized index includes track, module, revision ID, title, format, repository-relative source path, status, source references, and content URL. Manifest entries are preserved; revision IDs are deterministically derived from track and relative content path so duplicate module IDs in the source manifest do not collide.

## Add revision content

1. Add a real Markdown (`.md`), React JSX (`.jsx`), or JavaScript (`.js`) revision file to the learning workspace.
2. Add a manifest module entry with a repository-relative `path`, a title and source file references. Keep paths relative; do not include credentials.
3. Add a matching guide entry to `src/data/revision-guides.json` under the track and normalized topic key. Give `what`, `why`, `example`, and `interview` values in easy Roman Hindi/Hinglish; keep technical terms and the interview answer accurate. The build intentionally fails if this guide is missing.
4. Run `npm run sync:content` and confirm the new entry is reported.
5. Run `npm run build` before committing.

For `REVISION.md` entries, the module title is shown as the revision title. Individual JavaScript topic filenames become revision titles. React JSX revision files are parsed into topic cards with the original focused snippets, key terms, interview questions and quick summary. Lesson source files linked by the manifest are also shown as separate syntax-highlighted examples with an explanation. Markdown code blocks and JavaScript demonstrations receive the same short code-purpose explanation.

Every reader page shows a quick Hinglish explanation card before the original notes or code: what the concept means, why it exists, a practical application, and a concise interview-ready explanation. Code snippets keep their source and get a short purpose/execution note beneath them. Related lesson examples are included from safe, repository-relative source paths; `.env`, dependency, and Git folders are excluded by the synchronizer.

## Deployment on Vercel

- Root Directory: `06-Revision-Hub`
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

`vercel.json` supplies the SPA rewrite so nested routes load after refresh. No environment variables are required. The Vercel build must have access to the repository-root manifest and referenced content as part of the cloned repository.

## Browser-local features

Bookmarks, recent history, and theme preference use `localStorage`. They survive refreshes in the same browser profile and do not synchronize across devices.
