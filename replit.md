# Scalp Tracker

## Overview

Scalp Tracker is a mobile-first health tracking application that helps users monitor their daily scalp condition and hair care routine. Users can log scalp metrics (itch level, flakes, oiliness, hair shedding), track hair washing activities, and record scalp oiling treatments. The app provides visual insights through charts and trend analysis to help users understand patterns in their scalp health over time.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**Routing**: Wouter for client-side routing with three main pages:
- Dashboard (home page with daily logging and trend visualization)
- Calendar (monthly view of logged data)
- Settings (user preferences and data management)

**UI Component Library**: Radix UI primitives with shadcn/ui components following the "new-york" style variant

**Styling**: Tailwind CSS with a custom Material Design-inspired theme system supporting both light and dark modes. The design emphasizes touch-optimized mobile interactions with minimum 44px tap targets and clear visual hierarchies for health data.

**State Management**: 
- React Query (@tanstack/react-query) for server state management and caching
- Local React state for component-level UI state
- localStorage for client-side data persistence (no server-side database currently in use)

**Data Visualization**: Recharts library for line and bar charts showing weekly, monthly, and 6-month trends

### Backend Architecture

**Server Framework**: Express.js with TypeScript

**Development Setup**: Vite middleware mode for HMR during development, with separate production build process

**API Structure**: RESTful API routes prefixed with `/api` (currently minimal implementation as data is stored client-side)

**Storage Strategy**: Client-side localStorage implementation instead of traditional server database. All CRUD operations happen in the browser through `client/src/lib/storage.ts`, which provides a structured interface for managing scalp logs, wash logs, oiling logs, and user preferences.

**Rationale**: Client-side storage was chosen for simplicity and privacy, keeping user health data entirely on their device. The architecture includes a storage interface (`server/storage.ts`) that can be expanded to support server-side persistence if needed.

### Data Storage Solutions

**Current Implementation**: Browser localStorage with structured key-value storage:
- `scalpTracker_scalpLogs`: Daily scalp condition metrics
- `scalpTracker_washLogs`: Hair washing activities  
- `scalpTracker_oilingLogs`: Scalp oiling treatments
- `scalpTracker_preferences`: User settings including reminder times

**Schema Definition**: Drizzle ORM schemas defined in `shared/schema.ts` using PostgreSQL dialect, providing type-safe interfaces for:
- Scalp logs (itch level, flakes severity, oiliness level, hair shedding, notes)
- Wash logs (wash type: none/water/normal/medicated, conditioner usage)
- Oiling logs (oiling level, oil type used)

**Future Migration Path**: The Drizzle configuration (`drizzle.config.ts`) and schema definitions enable future migration to PostgreSQL database (likely Neon serverless) when server-side storage is needed.

### Design System

**Color System**: Custom HSL-based color palette optimized for health data visualization:
- Light mode: Near-white backgrounds (98% lightness) with calming health blue primary color
- Dark mode: Deep charcoal backgrounds with elevated surfaces for better contrast
- Semantic colors for data states (success green, warning orange, error red)

**Typography**: 
- Primary font: Inter for UI text and labels
- Monospace font: JetBrains Mono for numeric data display
- Consistent type scale with text-2xl for page titles, text-lg for sections, text-sm for metric labels

**Interaction Patterns**:
- Hover effects using CSS custom properties (`--elevate-1`, `--elevate-2`)
- Touch-friendly 44px minimum tap targets
- Bottom navigation for mobile-first experience
- Dialog-based forms for data entry

### External Dependencies

**UI Components**: 
- Radix UI ecosystem for accessible primitives (dialogs, popovers, dropdowns, switches, sliders)
- Lucide React for consistent iconography

**Date Handling**: date-fns for date manipulation and formatting in local timezone

**Form Management**: React Hook Form with Zod resolvers for validation

**Notifications**: Client-side reminder system using localStorage to track notification state

**Development Tools**:
- Replit-specific plugins for development experience (runtime error overlay, cartographer, dev banner)
- ESBuild for production server bundling
- TypeScript for type safety across client, server, and shared code

**Database Tooling** (configured but not actively used):
- Drizzle ORM and Drizzle Kit for schema management
- @neondatabase/serverless driver ready for PostgreSQL integration
- connect-pg-simple for potential session management