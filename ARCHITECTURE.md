# Architecture Documentation

## System Overview

The Natural Language Security Control system is a microservices-based application that interprets natural language commands to control a security system.

## Components

### Backend (Node.js/Express)

**Technology Stack:**
- Node.js 20
- Express.js
- TypeScript
- Jest for testing

**Key Features:**
- RESTful API design
- Pattern-based NLP engine
- Structured logging with correlation IDs
- In-memory data storage
- Comprehensive error handling

**Architecture Layers:**

1. **Routes Layer**
   - HTTP request handling
   - Input validation
   - Response formatting

2. **Services Layer**
   - Business logic
   - NLP processing
   - Data operations

3. **Middleware Layer**
   - Error handling
   - Request logging
   - CORS and security

4. **Utilities Layer**
   - Logging
   - Configuration
   - Type definitions

### Frontend (Next.js/React)

**Technology Stack:**
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS v4

**Key Features:**
- Server-side rendering
- Responsive design
- Real-time command execution
- Command history tracking

**Component Structure:**
- Container components (state management)
- Presentation components (UI)
- Utility components (reusable elements)

## Data Flow

1. User enters natural language command in UI
2. Frontend sends POST request to \`/nl/execute\`
3. Backend NLP service parses command
4. Intent and entities extracted
5. Appropriate API endpoint called
6. Result returned to frontend
7. UI displays detailed execution results

## Security Considerations

1. **PIN Protection**
   - Automatic masking in logs
   - Masked in API responses
   - Never exposed in error messages

2. **Input Validation**
   - Schema validation with Zod
   - Type checking with TypeScript
   - Sanitization of user input

3. **HTTP Security**
   - Helmet.js security headers
   - CORS configuration
   - Request size limits

## Observability

1. **Logging**
   - Structured JSON format
   - Correlation IDs for tracing
   - Automatic PII masking
   - Multiple log levels

2. **Health Checks**
   - HTTP endpoint (/healthz)
   - Docker health checks
   - Startup probes

3. **Metrics**
   - Request duration tracking
   - Error rate monitoring
   - Success/failure tracking

## Scalability Considerations

**Current State:**
- In-memory storage (single instance)
- Stateful application

**Future Enhancements:**
- Redis for distributed state
- PostgreSQL for persistence
- Horizontal scaling with load balancer
- Stateless design with external storage

## Testing Strategy

1. **Unit Tests**
   - Individual functions and methods
   - Isolated component testing
   - Mock external dependencies

2. **Integration Tests**
   - API endpoint testing
   - Service layer integration
   - Database operations

3. **E2E Tests**
   - Full request/response cycle
   - Multiple component interaction
   - Real-world scenarios

## Deployment

**Docker Compose:**
- Multi-container orchestration
- Network isolation
- Health check integration
- Volume management

**Production Considerations:**
- Environment-based configuration
- Secret management
- Log aggregation
- Monitoring and alerting

## Performance

**Backend:**
- Pattern matching (O(n) complexity)
- In-memory storage (O(1) lookups)
- Minimal external dependencies

**Frontend:**
- Server-side rendering
- Code splitting
- Optimized bundle size
- Lazy loading

## Future Architecture

**Potential Enhancements:**
1. LLM integration for advanced NLP
2. Event-driven architecture
3. CQRS pattern for read/write separation
4. GraphQL API layer
5. Real-time updates with WebSockets
6. Microservices decomposition
