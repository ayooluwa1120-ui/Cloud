# MicroDrive

MicroDrive is a frontend cloud-storage product prototype built with Next.js App Router, React, TypeScript, and Tailwind CSS. It currently includes sign-in and account-creation screens plus a file-dashboard navigation shell.

## Tech Stack

- Next.js 16
- React 19
- TypeScript 7
- Tailwind CSS 4
- React Icons
- Biome

## Implemented Pages

| Route | Description |
| --- | --- |
| `/` | Sign-in form with email, password, remember-me, forgot-password, Google sign-in, and signup links |
| `/signup` | Account-creation form with name, date of birth, password, Google sign-up, and sign-in link |
| `/dashboard/allFiles` | All-files dashboard placeholder |
| `/dashboard/favorites` | Favorites files dashboard placeholder |
| `/dashboard/images` | Image files  dashboard placeholder |
| `/dashboard/documents` | Documents dashboard placeholder |
| `/dashboard/sheets` | Excel Sheets dashboard placeholder |
| `/dashboard/presentations` | Presentations dashboard placeholder |
| `/dashboard/svgs` | SVGs dashboard placeholder |
| `/dashboard/bin` | Bin dashboard placeholder |

The dashboard pages share the client-side `Sidebar` navigation component. The "Add file" control currently opens a native file picker only; it does not upload or store files.

## Project Structure

```text
app/
├── api/post/
│   ├── userLoginRoute.ts       # Empty login route placeholder
│   └── userSignUpRoute.ts      # Empty signup route placeholder
├── components/
│   └── sidebar.tsx             # Dashboard navigation and file-picker UI
├── dashboard/
│   ├── allFiles/page.tsx
│   ├── bin/page.tsx
│   ├── documents/page.tsx
│   ├── favorites/page.tsx
│   ├── images/page.tsx
│   ├── presentations/page.tsx
│   ├── sheets/page.tsx
│   └── svgs/page.tsx
├── signup/page.tsx             # Account-creation screen
├── globals.css                 # Tailwind CSS entry point
├── layout.tsx                  # Root document layout
└── page.tsx                    # Sign-in screen
```

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:3000`.

### Production

```bash
npm run build
npm run start
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Run the production server |
| `npm run lint` | Run Biome checks across the project |
| `npm run format` | Format the project with Biome |

## Current Limitations

- Authentication forms are visual prototypes and do not submit to a backend.
- Google sign-in and sign-up buttons are not integrated with an identity provider.
- The forgot-password link is a placeholder.
- The login and signup API files are empty placeholders.
- Dashboard content is placeholder text; file metadata and storage operations are not implemented.
- No real sessions, protected routes, database, or file-storage service are configured.
- Environment and credential configuration are not documented as part of a working authentication flow.

## Validation

The production build has been verified successfully with `npm run build`. All implemented routes were prerendered as static pages.

`npx biome check app` currently reports formatting and import-order issues in application source files. `npm run lint` also scans generated `.next` output, so its repository-wide result can include build artifacts.
