# Backend - Natural Language Security Control

Node.js/Express backend with NLP engine for interpreting natural language commands.

## Quick Start

\`\`\`bash
npm install
npm run dev
\`\`\`

## Scripts

- \`npm run dev\` - Start development server with hot reload
- \`npm run build\` - Build TypeScript to JavaScript
- \`npm start\` - Start production server
- \`npm test\` - Run tests
- \`npm run test:watch\` - Run tests in watch mode
- \`npm run test:coverage\` - Run tests with coverage
- \`npm run lint\` - Lint code

## Architecture

### Services Layer

**NLPService** (\`services/nlp.ts\`)
- Pattern matching with regex
- Entity extraction (names, PINs, time ranges)
- Intent classification with confidence scoring

**SecurityApiService** (\`services/securityApi.ts\`)
- Business logic for security operations
- Input validation
- PIN masking for security

**Storage** (\`services/storage.ts\`)
- In-memory data storage
- User management
- System state management

### Routes Layer

**Health Router** (\`routes/health.ts\`)
- Health check endpoint

**API Router** (\`routes/api.ts\`)
- Direct security API endpoints
- Input validation
- Error handling

**NL Router** (\`routes/nl.ts\`)
- Natural language command processing
- Intent to API mapping
- Response formatting

### Middleware

**Error Handler** (\`middleware/errorHandler.ts\`)
- Centralized error handling
- Consistent error responses
- Error logging with correlation IDs

**Request Logger** (\`middleware/requestLogger.ts\`)
- Request/response logging
- Duration tracking
- Correlation ID propagation

### Utilities

**Logger** (\`utils/logger.ts\`)
- Structured JSON logging
- Automatic PIN masking
- Log level filtering
- Correlation ID support

## Testing

Tests are organized by layer:

\`\`\`
src/
├── services/__tests__/
│   ├── nlp.test.ts
│   ├── securityApi.test.ts
│   └── storage.test.ts
├── routes/__tests__/
│   ├── api.test.ts
│   └── nl.test.ts
└── utils/__tests__/
    └── logger.test.ts
\`\`\`

Run tests:
\`\`\`bash
npm test                 # All tests
npm test nlp            # Specific test file
npm run test:coverage   # With coverage report
\`\`\`

## Adding New Intents

1. Add pattern to \`services/nlp.ts\`:
\`\`\`typescript
{
  intent: "NEW_INTENT",
  patterns: [/pattern1/i, /pattern2/i],
  extractor: (text, match) => {
    // Extract entities
    return { entity1: value1 }
  }
}
\`\`\`

2. Add handler in \`routes/nl.ts\`:
\`\`\`typescript
case "NEW_INTENT": {
  apiCall = { endpoint: "/api/new-endpoint", method: "POST" }
  apiResult = securityApiService.newMethod(intent.entities)
  break
}
\`\`\`

3. Add tests in \`services/__tests__/nlp.test.ts\`

## Environment Variables

- \`NODE_ENV\` - Environment (development/production)
- \`PORT\` - Server port (default: 8080)
- \`LOG_LEVEL\` - Logging level (default: info)
- \`CORS_ORIGIN\` - CORS allowed origins (default: *)
