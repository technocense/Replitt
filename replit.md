# GlobalVisa - Immigration & Company Formation Platform

## Overview

GlobalVisa is a modern web application providing corporate immigration and company formation services. The platform offers a professional, marketing-focused landing page that showcases various immigration and business services for entrepreneurs, startups, investors, and families. Built with a clean, corporate aesthetic inspired by modern SaaS design patterns, the application features smooth animations, progressive disclosure, and a guided user journey through service offerings.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server with HMR (Hot Module Replacement)
- **Wouter** for lightweight client-side routing
- **React Router** pattern with single-page application (SPA) structure

**UI Component System**
- **shadcn/ui** component library based on Radix UI primitives (New York style variant)
- **Tailwind CSS** for utility-first styling with custom design tokens
- Component architecture follows atomic design principles with reusable UI primitives
- Custom CSS variables for theming with light/dark mode support
- Typography system using Inter (primary) and Playfair Display (accent) fonts

**State Management & Data Fetching**
- **TanStack Query (React Query)** for server state management
- Custom API client with fetch-based request handling
- Form state managed via **React Hook Form** with Zod validation
- Toast notifications for user feedback

**Animation Strategy**
- Intersection Observer API for scroll-triggered animations
- CSS transitions and transforms for smooth element reveals
- Progressive disclosure pattern with staggered animation delays
- Framer Motion concepts applied through CSS classes (hover-elevate, active-elevate-2)

### Backend Architecture

**Server Framework**
- **Express.js** TypeScript server with ES modules
- RESTful API design pattern
- Middleware-based request processing pipeline
- Request/response logging with performance metrics
- Separate route handlers for API endpoints

**Data Layer**
- **In-memory storage** (MemStorage class) for development/demo purposes
- Storage abstraction (IStorage interface) allows easy migration to persistent databases
- **Drizzle ORM** configuration ready for PostgreSQL integration
- Database schema defined with Drizzle's type-safe schema builder
- Neon Serverless PostgreSQL driver configured but not yet connected

**Data Models**
- Primary entity: Consultation Requests
  - Fields: id, name, email, company, phone, serviceInterest, message, createdAt
  - Validation via Zod schemas derived from Drizzle schema
  - UUID-based identifiers
  - Timestamp tracking for creation

**Email Notification System**
- EmailService class with simulated email sending (console-based for development)
- Dual notification pattern: admin notification + customer confirmation
- Asynchronous email processing to avoid blocking API responses
- Ready for integration with production email services (Nodemailer, SendGrid, AWS SES)

### API Design

**Endpoints**
- `POST /api/consultations` - Create consultation request with validation
- `GET /api/consultations` - Retrieve all consultation requests
- `GET /api/consultations/:id` - Retrieve specific consultation request

**Error Handling**
- Zod validation errors return 400 with detailed error information
- 404 responses for missing resources
- 500 responses for server errors with logged details
- Centralized error response formatting

**Request/Response Format**
- JSON-based API communication
- Content-Type validation
- Raw body buffering for webhook support
- CORS and security headers via middleware

### Design System

**Color Palette**
- HSL-based color system with CSS custom properties
- Semantic color tokens (primary, secondary, accent, destructive, muted)
- Card and popover variants with distinct borders
- Automatic border computation for buttons using opacity modifiers

**Layout System**
- Container strategy: max-w-7xl with responsive padding
- Consistent spacing primitives (4, 6, 8, 12, 16, 20, 24, 32)
- Grid-based component layouts with responsive breakpoints
- Section spacing: py-16 md:py-24 lg:py-32

**Typography Scale**
- Hero headlines: text-5xl to text-7xl
- Section headers: text-3xl to text-5xl
- Body text: text-base to text-lg with relaxed leading
- Responsive type sizing across breakpoints

## External Dependencies

### Third-Party UI Libraries
- **@radix-ui/react-\*** - Headless UI primitives for accessible components (accordion, dialog, dropdown, select, etc.)
- **lucide-react** - Icon library for consistent iconography
- **embla-carousel-react** - Carousel/slider functionality
- **class-variance-authority** - Type-safe variant management for components
- **tailwind-merge** & **clsx** - Utility class composition

### Form & Validation
- **react-hook-form** - Performant form state management
- **@hookform/resolvers** - Form validation resolver integration
- **zod** - Runtime type validation and schema definition
- **drizzle-zod** - Zod schema generation from Drizzle schemas

### Database & ORM
- **drizzle-orm** - Type-safe SQL query builder and ORM
- **drizzle-kit** - Database migration and schema management tool
- **@neondatabase/serverless** - PostgreSQL driver for Neon serverless database
- **connect-pg-simple** - PostgreSQL session store (configured but not actively used)

### Development Tools
- **Replit-specific plugins**: vite-plugin-runtime-error-modal, vite-plugin-cartographer, vite-plugin-dev-banner
- **tsx** - TypeScript execution for development server
- **esbuild** - Fast JavaScript bundler for production builds
- **vite** - Next-generation frontend tooling

### Utility Libraries
- **date-fns** - Date manipulation and formatting
- **nanoid** - Compact unique ID generation
- **wouter** - Minimalist client-side router

### Future Integration Points
- Email service provider (Nodemailer, SendGrid, AWS SES) - currently simulated
- PostgreSQL database connection - schema ready via Drizzle
- Session management - session store configured but not implemented
- Authentication system - infrastructure prepared but not implemented