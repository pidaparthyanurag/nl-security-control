# Testing Documentation

## Overview

The project maintains comprehensive test coverage across all layers of the application.

## Backend Testing

### Test Structure

\`\`\`
backend/src/
├── services/__tests__/
│   ├── nlp.test.ts           # NLP pattern matching tests
│   ├── securityApi.test.ts   # Business logic tests
│   └── storage.test.ts       # Data storage tests
├── routes/__tests__/
│   ├── api.test.ts           # API endpoint tests
│   └── nl.test.ts            # NL endpoint tests
└── utils/__tests__/
    └── logger.test.ts        # Logging utility tests
\`\`\`

### Running Backend Tests

\`\`\`bash
cd backend

# Run all tests
npm test

# Watch mode
npm run test:watch

# With coverage
npm run test:coverage

# Specific test file
npm test nlp.test
\`\`\`

### Test Coverage Goals

- Statements: 70%+
- Branches: 70%+
- Functions: 70%+
- Lines: 70%+

## Frontend Testing

### Test Structure

\`\`\`
frontend/components/__tests__/
├── command-input.test.tsx
├── command-history.test.tsx
└── example-commands.test.tsx
\`\`\`

### Running Frontend Tests

\`\`\`bash
cd frontend

# Run all tests
npm test

# Watch mode
npm run test:watch
\`\`\`

## Test Categories

### Unit Tests

Test individual functions and components in isolation.

**Example:**
\`\`\`typescript
describe("NLPService", () => {
  it("should recognize 'arm the system'", () => {
    const result = nlpService.parseCommand("arm the system")
    expect(result.intent).toBe("ARM_SYSTEM")
  })
})
\`\`\`

### Integration Tests

Test multiple components working together.

**Example:**
\`\`\`typescript
describe("API Routes", () => {
  it("should add and list users", async () => {
    await request(app).post("/api/add-user").send({ name: "John", pin: "1234" })
    const response = await request(app).get("/api/list-users")
    expect(response.body.data.users).toHaveLength(1)
  })
})
\`\`\`

### E2E Tests

Test complete user flows through the NL interface.

**Example:**
\`\`\`typescript
describe("NL Routes", () => {
  it("should execute complex mother-in-law scenario", async () => {
    const response = await request(app)
      .post("/nl/execute")
      .send({ text: "My mother-in-law is coming..." })
    expect(response.body.result.success).toBe(true)
  })
})
\`\`\`

## Test Data

### Example Commands Tested

1. "arm the system"
2. "disarm the system"
3. "add user John with pin 4321"
4. "add a temporary user Sarah, pin 5678 from today 5pm to Sunday 10am"
5. "remove user John"
6. "show me all users"
7. "My mother-in-law is coming to stay for the weekend..."

## Continuous Integration

### Pre-commit Checks

\`\`\`bash
# Run linting
npm run lint

# Run tests
npm test

# Check coverage
npm run test:coverage
\`\`\`

### CI Pipeline

1. Install dependencies
2. Run linter
3. Run tests with coverage
4. Build Docker images
5. Run E2E tests
6. Generate coverage report

## Writing New Tests

### Best Practices

1. **Arrange-Act-Assert Pattern**
   \`\`\`typescript
   it("should do something", () => {
     // Arrange
     const input = "test"
     
     // Act
     const result = doSomething(input)
     
     // Assert
     expect(result).toBe("expected")
   })
   \`\`\`

2. **Descriptive Test Names**
   - Use "should" statements
   - Be specific about expected behavior
   - Include context when needed

3. **Test Isolation**
   - Clean up after each test
   - Don't depend on test order
   - Use beforeEach/afterEach

4. **Mock External Dependencies**
   - Mock API calls
   - Mock database operations
   - Mock time-dependent functions

## Debugging Tests

\`\`\`bash
# Run specific test
npm test -- -t "test name"

# Run with verbose output
npm test -- --verbose

# Run in debug mode
node --inspect-brk node_modules/.bin/jest --runInBand
\`\`\`

## Coverage Reports

Coverage reports are generated in:
- \`backend/coverage/\`
- \`frontend/coverage/\`

View HTML report:
\`\`\`bash
open coverage/lcov-report/index.html
\`\`\`
