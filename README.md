# 🌄 Jharkhand Tourism Portal (SIH Prototype)

## 📌 Overview

This project is a **prototype** of a **Jharkhand Tourism website**, created as part of a **Smart India Hackathon (SIH)** project idea.  
The purpose of this repository is to demonstrate the **frontend design, user experience, and basic backend structure**.

⚠️ **Important:**  
This is **not a complete production-ready application**.  
- Frontend work is the primary focus  
- Backend is **basic and partially implemented**  
- Some features are **mocked or under development**

---

## 📚 Documentation

- **[Project Structure](docs/PROJECT_STRUCTURE.md)** - Detailed explanation of folders and files
- **[Frontend Architecture](docs/FRONTEND.md)** - React components, hooks, and UI details
- **[Backend Architecture](docs/BACKEND.md)** - API routes, database, and server setup
- **[Project Status](docs/PROJECT_STATUS.md)** - Current completion status and roadmap
- **[TODO](TODO.md)** - 1-month development roadmap
- **[Changelog](CHANGELOG.md)** - Version history and changes

---

## 🎯 Purpose of This Prototype

- Showcase a modern **UI/UX design** for a tourism portal  
- Demonstrate **frontend architecture and animations**  
- Present a **basic full-stack structure** for SIH evaluation  
- Act as a **foundation** for future development  

---

## 🖥️ Frontend Architecture

The frontend is the **core focus** of this project.

- Built using **React 18 with TypeScript**
- Single Page Application (SPA)
- Feature-based component structure (Attractions, Culture, Wildlife, Festivals, etc.)
- Client-side routing using **Wouter**
- Server state handled using **TanStack Query**
- Styled using **Tailwind CSS**
- UI components from **shadcn/ui**
- Light and Dark mode support
- Smooth scroll-based animations using custom hooks

---

## ⚙️ Backend Architecture (Prototype Level)

The backend is implemented only to support the project structure.

- Built with **Express.js and TypeScript**
- REST API–based architecture
- Centralized route handling
- Basic error-handling middleware
- In-memory storage used during development

⚠️ Backend functionality is **limited** and intended only for demonstration.

---

## 🗄️ Data Storage

- Configured for **PostgreSQL**
- Uses **Drizzle ORM** for type-safe database operations
- Serverless PostgreSQL via **Neon Database**
- In-memory storage for local development
- Migration setup exists but is minimal in this prototype

---

## 🔐 Authentication & User Management (Basic)

- Simple username/password user schema
- UUID-based user IDs
- Abstract user storage interface
- Zod-based input validation
- Session setup prepared using PostgreSQL

⚠️ Authentication is **not production-ready**.

---

## 🧰 Tech Stack

### Core Technologies
- React 18
- TypeScript
- Express.js
- Drizzle ORM
- TanStack Query
- Tailwind CSS

### UI & Design
- shadcn/ui
- Radix UI
- Lucide React
- class-variance-authority

### Database
- PostgreSQL
- Neon Database
- connect-pg-simple

### Forms & Validation
- React Hook Form
- Zod
- @hookform/resolvers

### Animation & Interaction
- embla-carousel-react
- date-fns
- Custom animation hooks (intersection observer, counters)

### Development Tools
- Vite
- ESBuild
- Wouter

---

## 🚧 Project Status

- ✅ Frontend UI: Mostly completed (Prototype)
- ✅ Animations & UX: Implemented
- ⚠️ Backend APIs: Partial
- ❌ Complete authentication & security: Not implemented
- ❌ Production deployment: Not done

---

## 🚀 Future Scope

- Complete backend implementation
- Secure authentication & authorization
- Real tourism data integration
- Admin dashboard
- Booking and travel planning features
- Performance and security optimizations

---

## 📢 Disclaimer

This project is **only a prototype developed for Smart India Hackathon (SIH)**.  
It is intended for **demonstration and evaluation purposes only**, not for real-world deployment.
