# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an **Italian outdoor advertising marketplace** (OutdoorMarket) built with Next.js 14+ using the App Router. The application connects property owners who have billboard/advertising spaces with businesses looking to rent them.

## Key Technologies

- **Framework**: Next.js 14+ with App Router
- **Styling**: Tailwind CSS 3.3+
- **Language**: TypeScript (strict mode)
- **UI Components**: Headless UI, Heroicons
- **Maps**: Mapbox GL JS

## Architecture

### App Structure
- Uses Next.js App Router with file-based routing in `/app`
- Italian language interface (`lang="it"`)
- Mock data system instead of backend (see `lib/mockData.ts`)

### Key Directories
- `/app` - Next.js App Router pages and layouts
- `/components` - Reusable React components
- `/lib` - Shared utilities and mock data

### User Types & Routes
- **General Users**: Landing page (`/`), explore assets (`/explore`), asset details (`/asset/[id]`)
- **Property Owners**: Dashboard (`/owner/dashboard`), add assets (`/owner/new-asset`)
- **Administrators**: Admin dashboard (`/admin/dashboard`) for approval workflows
- **Authentication**: Login (`/login`) and signup (`/signup`) pages (UI only, no backend)

### Data Architecture
- Centralized in `lib/mockData.ts` with `Asset` interface
- Each asset has an `ownerId` for owner filtering
- Asset statuses: `active`, `pending`, `rejected`
- Key properties: title, city, price (monthly), OTS (daily traffic)

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Important Notes

- **No Backend**: Application uses mock data only - all data is in `lib/mockData.ts`
- **Italian Interface**: All user-facing text is in Italian
- **Authentication**: Login/signup pages exist but have no backend integration
- **Dashboard Access**: Direct links to owner/admin dashboards in header (no auth checks)
- **Asset Management**: Uses status-based workflow (pending → approved/rejected)

## Code Conventions

- Components in PascalCase (e.g., `AssetCard.tsx`)
- Italian comments and variable names where appropriate
- Tailwind CSS for all styling
- TypeScript strict mode enabled
- Import `Asset` interface from `lib/mockData.ts` when needed