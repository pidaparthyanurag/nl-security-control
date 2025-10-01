# Frontend - Natural Language Security Control

Next.js React frontend for the Natural Language Security Control system.

## Quick Start

\`\`\`bash
npm install
npm run dev
\`\`\`

Open [http://localhost:3005](http://localhost:3005)

## Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm start\` - Start production server
- \`npm test\` - Run tests
- \`npm run test:watch\` - Run tests in watch mode
- \`npm run lint\` - Lint code

## Components

### SecurityControl
Main container component that manages state and coordinates child components.

### CommandInput
Form for entering natural language commands with loading states.

### CommandHistory
Displays command execution history with detailed results including:
- Original command text
- NLP interpretation (intent, entities, confidence)
- API call details (endpoint, method, payload)
- Response data or errors

### ExampleCommands
Quick-access buttons for common commands to help users get started.

## Styling

The app uses:
- Tailwind CSS v4 for styling
- Dark theme with professional color palette
- Responsive design (mobile-first)
- Semantic design tokens for consistency

## Environment Variables

- \`NEXT_PUBLIC_API_URL\` - Backend API URL (default: http://localhost:8080)

## Testing

Tests use:
- Jest for test runner
- React Testing Library for component testing
- jsdom for DOM simulation

Run tests:
\`\`\`bash
npm test                # All tests
npm run test:watch      # Watch mode
\`\`\`

## Adding New Features

1. Create component in \`components/\`
2. Add tests in \`components/__tests__/\`
3. Import and use in \`app/page.tsx\`
4. Update types if needed
