# Backend Architecture

This document details the backend architecture of the Jharkhand Tourism Portal SIH prototype.

## Technology Stack

- **Express.js** with TypeScript for REST API development
- **Node.js** runtime environment
- **Drizzle ORM** for type-safe database operations
- **PostgreSQL** database with Neon serverless hosting
- **Passport.js** for authentication (basic setup)
- **OpenAI API** for AI-powered features

## Server Architecture

### Express Application Setup
The server is configured in `server/index.ts` with:
- JSON and URL-encoded body parsing
- Custom logging middleware for API requests
- Error handling middleware
- Vite integration for development mode
- Static file serving for production

### Route Organization
API routes are defined in `server/routes.ts`:
- `/api/chat` - AI chatbot endpoint
- `/api/generate-itinerary` - AI itinerary generation
- `/api/health` - Health check endpoint

### Middleware Stack
- **Body Parsing**: Express built-in JSON and URL-encoded parsers
- **CORS**: Configured for cross-origin requests (development)
- **Logging**: Custom middleware logging API requests with timing
- **Error Handling**: Centralized error response formatting
- **Session Management**: Express-session with PostgreSQL store (prepared)

## Data Layer

### Database Schema
Defined in `shared/schema.ts` using Drizzle ORM:
- **Users Table**: Basic user authentication (username, password)
- Type-safe insert and select schemas with Zod validation

### Storage Abstraction
`server/storage.ts` provides:
- In-memory storage for development
- PostgreSQL integration for production
- Abstract interface for data operations
- User CRUD operations

## Authentication System

### Current Implementation
- Basic user schema with username/password
- Passport.js LocalStrategy configured
- Session-based authentication (framework in place)
- UUID-based user IDs

### Security Considerations
- Password hashing (bcrypt planned)
- Session security with secure cookies
- Input validation with Zod schemas
- Rate limiting (to be implemented)

## AI Integration

### OpenAI Service
`server/lib/openai.ts` handles:
- Chatbot responses for tourism queries
- Itinerary generation based on user preferences
- Multi-language support
- Conversation history management

### API Endpoints
- **Chat Endpoint**: Processes user messages and returns AI responses
- **Itinerary Endpoint**: Generates personalized travel itineraries
- **Health Endpoint**: Server status monitoring

## Development and Production

### Development Mode
- Vite integration for frontend serving
- Hot reload for backend changes
- In-memory storage for quick development
- Detailed logging and error messages

### Production Mode
- Static file serving from `dist/`
- PostgreSQL database connection
- Optimized error handling
- Environment-based configuration

## API Design Principles

### RESTful Design
- Resource-based URL structure
- HTTP methods for CRUD operations
- JSON request/response format
- Consistent error response structure

### Validation and Error Handling
- Zod schemas for input validation
- Structured error responses
- HTTP status code compliance
- Detailed error logging

## Performance and Scalability

### Current Limitations
- In-memory storage for development
- Basic error handling
- No caching layer implemented
- Single server instance

### Future Considerations
- Database connection pooling
- Redis for session/caching
- API rate limiting
- Horizontal scaling preparation

## Monitoring and Logging

### Logging Strategy
- Request/response logging with timing
- Error logging with stack traces
- Health check endpoint for monitoring
- Structured log format for analysis

### Health Checks
- `/api/health` endpoint returns server status
- Timestamp for uptime monitoring
- Basic service availability check

## Environment Configuration

### Environment Variables
- `PORT` - Server port (default: 10000)
- `NODE_ENV` - Environment mode (development/production)
- Database connection strings
- OpenAI API keys
- Session secrets

### Configuration Management
- Environment-based settings
- Secure credential handling
- Development/production parity
