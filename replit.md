# TaskFlow - Modern Todo Application

## Overview

TaskFlow is a production-ready todo application built with a modern full-stack TypeScript architecture. The application features complete authentication flows (signup, login, password reset), comprehensive todo management (create, edit, delete, toggle completion), and a Linear-inspired UI design system built with shadcn/ui components and Tailwind CSS.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing

**State Management Strategy**
- Zustand with persistence middleware for global authentication state (token, user, logout)
- TanStack React Query (v5) for all server state management and API data caching
- React Hook Form with Zod resolvers for all form state and validation

**Design System**
- shadcn/ui component library using Radix UI primitives
- Tailwind CSS with custom design tokens following Linear/Material Design principles
- Inter font family from Google Fonts
- Custom spacing system using Tailwind units (2, 4, 8, 12, 16)
- Elevation system with hover and active states via custom CSS classes

**Form Validation & API Integration**
- Zod schemas for runtime type validation on API responses and form inputs
- Axios with request/response interceptors for automatic JWT token injection and 401 handling
- Shared schema definitions between client and server via `@shared/schema`

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript
- Custom Vite integration for development with HMR support
- Middleware for request logging, JSON parsing, and raw body capture

**Authentication & Security**
- JWT-based authentication using jsonwebtoken library
- bcrypt.js for password hashing
- Token-based password reset flow with expiry timestamps
- Bearer token authentication via Authorization header
- Auth middleware for protecting routes

**API Design Pattern**
- RESTful API endpoints under `/api` namespace
- Centralized route registration via `registerRoutes` function
- Request/response logging with duration tracking
- Error handling with appropriate HTTP status codes

**Data Storage Abstraction**
- IStorage interface pattern for database operations
- In-memory implementation (MemStorage) for development/testing
- Designed to support future database adapters (PostgreSQL via Drizzle ORM)
- CRUD operations for users and todos with UUID-based IDs

### Database Schema (Drizzle ORM Ready)

**Schema Definition**
- Drizzle ORM schema defined in `shared/schema.ts`
- PostgreSQL dialect configuration
- Two primary tables: `users` and `todos`

**Users Table**
- UUID primary key with auto-generation
- Email uniqueness constraint
- Password field (hashed)
- Reset token fields for password recovery

**Todos Table**
- UUID primary key with auto-generation
- Foreign key reference to users table
- Boolean completion status with default false
- Optional due date and description fields
- Automatic timestamp tracking for creation

**Validation**
- Zod schemas derived from Drizzle table definitions via `createInsertSchema`
- Type-safe insert operations with TypeScript inference
- Shared types between frontend and backend

## External Dependencies

### Third-Party UI Components
- **Radix UI**: Accessible, unstyled primitives for 20+ components (dialog, dropdown, popover, etc.)
- **shadcn/ui**: Pre-built component library following New York style variant
- **Lucide React**: Icon library for consistent iconography

### State & Data Management
- **TanStack React Query**: Server state synchronization and caching
- **Zustand**: Lightweight state management with localStorage persistence
- **React Hook Form**: Performant form handling with minimal re-renders

### Validation & Type Safety
- **Zod**: Runtime schema validation for forms and API responses
- **@hookform/resolvers**: Integration between React Hook Form and Zod

### Backend Services
- **bcryptjs**: Password hashing algorithm
- **jsonwebtoken**: JWT token generation and verification
- **@neondatabase/serverless**: PostgreSQL driver (configured but not actively used with in-memory storage)

### Development Tools
- **tsx**: TypeScript execution for development server
- **esbuild**: Fast bundling for production builds
- **Drizzle Kit**: Database migrations and schema management
- **Tailwind CSS**: Utility-first CSS framework with PostCSS

### Date Handling
- **date-fns**: Lightweight date formatting and manipulation library

### Routing
- **Wouter**: Minimalist routing library (1.5KB alternative to React Router)