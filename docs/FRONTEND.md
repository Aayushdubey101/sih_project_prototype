# Frontend Architecture

This document details the frontend architecture of the Jharkhand Tourism Portal SIH prototype.

## Technology Stack

- **React 18** with TypeScript for component-based UI development
- **Vite** for fast development and optimized production builds
- **Tailwind CSS** for utility-first styling
- **shadcn/ui** component library built on Radix UI primitives
- **Wouter** for lightweight client-side routing
- **TanStack Query** for server state management
- **Framer Motion** for smooth animations and transitions

## Application Structure

### Single Page Application (SPA)
The frontend is built as a modern SPA with:
- Client-side routing using Wouter
- Lazy-loaded page components
- Shared layout and navigation
- Responsive design for all screen sizes

### Component Architecture
Components are organized by feature and reusability:

#### Page Components (`src/pages/`)
- `home.tsx` - Landing page with hero section and overview
- `attractions.tsx` - Tourist attractions showcase
- `trip-planner.tsx` - AI-powered itinerary planning
- `ar-preview.tsx` - Augmented reality tourism experiences
- `eco-challenge.tsx` - Eco-tourism activities and challenges
- `marketplace.tsx` - Local artisan marketplace
- `not-found.tsx` - 404 error handling

#### Feature Components (`src/components/`)
- **Section Components**: `hero-section.tsx`, `attractions-section.tsx`, `culture-section.tsx`, etc.
- **Interactive Components**: `tourism-map.tsx`, `chatbot.tsx`, `floating-chatbot.tsx`
- **Layout Components**: `navigation.tsx`, `footer.tsx`
- **UI Components**: Complete shadcn/ui library in `ui/` folder

#### Custom Hooks (`src/hooks/`)
- `use-counter-animation.tsx` - Animated number counters for statistics
- `use-intersection-observer.tsx` - Element visibility detection for scroll animations
- `use-mobile.tsx` - Mobile device detection for responsive behavior
- `use-theme.tsx` - Light/dark theme management
- `use-toast.ts` - Toast notification system

## State Management

### Client State
- **React Hooks**: useState, useEffect for local component state
- **Context API**: Theme provider for global theme state

### Server State
- **TanStack Query**: For API data fetching, caching, and synchronization
- Configured in `src/lib/queryClient.ts`
- Handles loading states, error states, and background refetching

## Styling and Design

### Tailwind CSS
- Utility-first CSS framework
- Custom design tokens and responsive breakpoints
- Dark mode support with CSS variables
- Optimized bundle size with purging

### Component Library
- **shadcn/ui**: Accessible, customizable components
- Built on Radix UI primitives
- Consistent design system
- Theme-aware components

### Animations
- **Framer Motion**: Declarative animations
- Scroll-triggered animations using intersection observer
- Smooth page transitions
- Performance-optimized animations

## Routing and Navigation

### Client-Side Routing
- **Wouter**: Lightweight routing library
- Declarative route definitions in `App.tsx`
- Nested routing support
- Programmatic navigation

### Navigation Components
- Responsive navigation bar with mobile menu
- Breadcrumb navigation for deep pages
- Active link highlighting
- Smooth scroll behavior

## Performance Optimizations

### Build Optimization
- **Vite**: Fast development server and optimized production builds
- **ESBuild**: Lightning-fast TypeScript compilation
- **Tree Shaking**: Automatic dead code elimination
- **Code Splitting**: Route-based and component-based splitting

### Runtime Performance
- **React.lazy()**: Code splitting for page components
- **Intersection Observer**: Efficient scroll-based animations
- **Memoization**: React.memo for expensive components
- **Image Optimization**: Proper sizing and lazy loading

## Accessibility

### WCAG Compliance
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- Focus management

### Component Accessibility
- shadcn/ui components include accessibility features
- Custom components follow accessibility best practices
- Color contrast ratios meet WCAG standards
- Focus indicators for interactive elements

## Development Experience

### TypeScript Integration
- Strict type checking
- IntelliSense and auto-completion
- Compile-time error detection
- Better refactoring capabilities

### Development Tools
- **Vite Dev Server**: Hot module replacement
- **ESLint**: Code linting and formatting
- **TypeScript Compiler**: Type checking
- **Browser DevTools**: Debugging and profiling

## Mobile Responsiveness

### Responsive Design
- Mobile-first approach
- Flexible grid systems
- Touch-friendly interactions
- Optimized typography scaling

### Progressive Web App (PWA) Ready
- Service worker setup prepared
- App manifest structure
- Offline capability foundation
- Installable web app features

## Testing Strategy

### Component Testing
- Unit tests for utility functions
- Integration tests for component interactions
- Visual regression testing prepared
- Accessibility testing with automated tools

### End-to-End Testing
- User journey testing
- Cross-browser compatibility
- Mobile device testing
- Performance testing

## Deployment and Build

### Build Process
- `npm run build`: Production build with optimization
- `npm run dev`: Development server with hot reload
- Environment-based configuration
- Asset optimization and minification

### Static Asset Handling
- Image optimization
- Font loading optimization
- CSS and JavaScript minification
- Cache busting for assets

## Browser Support

### Target Browsers
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Progressive enhancement approach
- Graceful degradation for older browsers

### Polyfills
- Core-js for JavaScript features
- Web API polyfills as needed
- CSS custom properties fallbacks
