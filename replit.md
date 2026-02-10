# APNAGHAR - Home Design & Builder Finder App

## Overview

APNAGHAR is a location-based mobile application built with React Native (Expo) that connects users with verified Indian interior designers, architects, builders, and home service professionals. The app features a modern blue-gradient UI theme with professional listings, chat functionality, a design inspiration feed, and user profiles with favorites management.

The project uses a monorepo-style structure with an Expo/React Native frontend and an Express.js backend server, sharing types and schemas through a `shared/` directory. It targets Android, iOS, and web platforms.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend (Expo / React Native)
- **Framework**: Expo SDK 54 with React Native 0.81, using the new architecture (`newArchEnabled: true`)
- **Routing**: expo-router v6 with file-based routing. Tab navigation lives in `app/(tabs)/` with 5 tabs: Home, Feed, Search, Messages, Profile. Detail screens are at `app/professional/[id].tsx` and `app/chat/[id].tsx`
- **State Management**: React Context API (`FavoritesProvider` in `lib/favorites-context.tsx`) for favorites, with `@tanstack/react-query` set up for server state management via `lib/query-client.ts`
- **Local Storage**: AsyncStorage for persisting favorites and session data
- **UI Libraries**: expo-linear-gradient, expo-blur, expo-image, expo-haptics, react-native-reanimated for animations, react-native-gesture-handler, expo-glass-effect
- **Fonts**: Poppins (400, 500, 600, 700 weights) loaded via `@expo-google-fonts/poppins`
- **Design System**: Centralized color constants in `constants/colors.ts` with a blue-gradient theme (primary: #1565C0, dark: #0A1929)
- **Data**: Currently using static mock data defined in `lib/data.ts` (professionals, feed posts, messages, chat messages). The data types are well-defined with TypeScript interfaces

### Backend (Express.js)
- **Server**: Express v5 running on Node.js, defined in `server/index.ts`
- **Routes**: Registered in `server/routes.ts` — currently minimal with a placeholder for `/api` prefixed routes
- **Storage**: `server/storage.ts` implements an `IStorage` interface with `MemStorage` (in-memory Map-based storage) as the current implementation. This is designed to be swapped for a database-backed implementation
- **CORS**: Dynamic CORS configuration that supports Replit dev domains and localhost for Expo web development
- **Static Serving**: In production, serves a static landing page from `server/templates/landing-page.html`

### Database Schema (Drizzle ORM + PostgreSQL)
- **ORM**: Drizzle ORM with PostgreSQL dialect, configured in `drizzle.config.ts`
- **Schema**: Defined in `shared/schema.ts` — currently has a `users` table with `id` (UUID, auto-generated), `username` (unique text), and `password` (text)
- **Validation**: Uses `drizzle-zod` to generate Zod schemas from Drizzle table definitions (`insertUserSchema`)
- **Migrations**: Output to `./migrations` directory, pushed with `npm run db:push`
- **Note**: The database schema is minimal — the app's main data (professionals, posts, messages) is still hardcoded in `lib/data.ts` and hasn't been migrated to the database yet

### Build & Deployment
- **Dev workflow**: Two parallel processes — `expo:dev` for the mobile/web client and `server:dev` for the Express backend
- **Production build**: `expo:static:build` creates a static web export via a custom `scripts/build.js`, `server:build` uses esbuild to bundle the server
- **Production server**: `server:prod` serves the built application
- **Environment**: Uses Replit environment variables (`REPLIT_DEV_DOMAIN`, `REPLIT_DOMAINS`, `DATABASE_URL`) for configuration

### Key Design Patterns
- **Shared types**: The `shared/` directory contains schemas used by both frontend and backend
- **Path aliases**: `@/*` maps to project root, `@shared/*` maps to `shared/`
- **Error handling**: Custom `ErrorBoundary` class component wrapping the app with a fallback UI
- **Platform adaptation**: Extensive use of `Platform.OS` checks for web vs native differences (haptics, keyboard handling, safe areas)
- **Component architecture**: Reusable card components (`ProfessionalCard`, `FeedCard`), skeleton loaders for loading states, keyboard-aware scroll views with platform compatibility

## External Dependencies

### Database
- **PostgreSQL**: Connected via `DATABASE_URL` environment variable, used with Drizzle ORM. Required for the users table; ensure the database is provisioned before running

### Key npm Packages
- **expo** (~54.0.27): Core framework for cross-platform React Native development
- **express** (^5.0.1): Backend HTTP server
- **drizzle-orm** (^0.39.3) + **drizzle-kit**: Database ORM and migration tooling
- **pg** (^8.16.3): PostgreSQL client for Node.js
- **@tanstack/react-query** (^5.83.0): Server state management (configured but not heavily used yet)
- **zod** + **drizzle-zod**: Schema validation
- **patch-package**: Applied via postinstall script for any patched dependencies

### External Services
- No third-party APIs are currently integrated (no auth providers, no map services, no payment gateways)
- The app is designed for Replit deployment, using Replit-specific environment variables for domain configuration and CORS