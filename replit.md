# School Management System

## Overview

A comprehensive school management system built with React and Express.js for managing students, classes, teachers, and generating reports. The application provides a modern web interface for educational institutions to track student enrollment, class assignments, teacher information, and generate analytics reports. The system is designed for Uzbek schools with localized interface text and supports typical school administrative workflows.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and component-based architecture
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **Charts**: Chart.js for data visualization and analytics displays
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Language**: TypeScript with ES modules for type safety and modern JavaScript features
- **Data Layer**: In-memory storage implementation with interface-based design for easy database migration
- **API Design**: RESTful endpoints following conventional HTTP methods and status codes
- **Error Handling**: Centralized error middleware with structured error responses
- **Logging**: Request/response logging middleware for API monitoring

### Data Storage Solutions
- **Current Implementation**: In-memory storage using Maps for development and testing
- **Database Schema**: Drizzle ORM configured for PostgreSQL with proper table relationships
- **Migration Support**: Drizzle migrations configured for schema evolution
- **Data Models**: Students, Classes, and Teachers with appropriate foreign key relationships

### Authentication and Authorization
- **Current State**: No authentication implemented - designed for internal school network use
- **Session Management**: Express session middleware configured for future authentication
- **Access Control**: Interface designed for role-based access when authentication is added

### External Dependencies
- **Database**: Neon serverless PostgreSQL configured via Drizzle ORM
- **UI Components**: Radix UI for accessible, unstyled component primitives
- **Icons**: Font Awesome icons via CDN for consistent iconography
- **Charts**: Chart.js for generating statistical visualizations
- **Styling**: Tailwind CSS for utility-first styling approach
- **Form Handling**: React Hook Form with Zod validation for type-safe forms
- **Date Handling**: date-fns for date manipulation and formatting