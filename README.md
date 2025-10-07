# Team Management Application

A modern, accessible team management UI built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- 📋 List teams with pagination, sorting, and filtering
- ➕ Create new teams with form validation
- ✏️ Edit existing teams
- 🗑️ Delete teams with confirmation
- ♿ Fully accessible (ARIA labels, keyboard navigation)
- 📱 Responsive design
- 🧪 Comprehensive test coverage
- ⚡ Performance optimized

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: Zustand
- **Form Handling**: React Hook Form + Zod validation
- **Testing**: Jest + React Testing Library
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. **Install dependencies**:
   ```bash
   npm install

2. Run the development server:

bash
npm run dev

3. Open your browser and navigate to http://localhost:3000

Scripts
npm run dev - Start development server with Turbopack

npm run build - Build for production with Turbopack

npm run start - Start production server

npm run lint - Run ESLint

npm test - Run test suite

npm test -- --watch - Run tests in watch mode

npm test -- --coverage - Run tests with coverage report

Project Structure:

src/
├── app/                    # Next.js App Router pages
├── components/            # Reusable UI components
│   ├── ui/               # shadcn/ui based components
│   └── features/         # Feature-specific components
├── features/teams/       # Team management feature
│   ├── components/       # Team-related components
│   └── stores/          # Team state management
├── stores/              # Global state stores
├── types/               # TypeScript type definitions
├── lib/                 # Utilities and configurations
└── assets/              # Icons and static assets

State Management Approach:
We use Zustand for state management with a feature-based store structure:

Teams Store: Manages team data, loading states, and CRUD operations

Centralized State: Each feature has its own store for better separation

Type Safety: Full TypeScript integration with typed actions and state

Mock API & Testing:
Simulating API Failures
The mock API includes built-in failure simulation for testing error handling:

// In your test files, mock the store to reject
mockStore.createTeam.mockRejectedValueOnce(new Error('API Error'));

// Or simulate network errors
mockStore.getTeams.mockRejectedValueOnce(new Error('Network Error'));

Testing Strategy:
Unit Tests: Individual component testing with React Testing Library

Integration Tests: User workflow testing (create, edit, delete teams)

Mock Store: Isolated store testing with jest mocks

Accessibility: ARIA label testing and keyboard navigation

Architecture Decision Record:
ADR: Zustand over React Context for State Management
Decision: We chose Zustand over React Context for global state management due to its simplicity, performance, and TypeScript support.

Rationale:

Performance: Zustand avoids unnecessary re-renders by default, unlike Context which re-renders all consumers on any state change

Simplicity: Minimal boilerplate with a straightforward API

TypeScript: Excellent TypeScript support with inferred types

DevTools: Built-in Redux DevTools integration for debugging

Bundle Size: Smaller bundle size compared to Redux Toolkit

Alternative Considered: React Context + useReducer was considered but rejected due to performance concerns with frequent state updates and the prop drilling complexity in medium-sized applications.

Deployment
Vercel (Recommended)
The easiest way to deploy your Next.js app is to use the Vercel Platform from the creators of Next.js.

Push your code to GitHub

Connect your repository to Vercel

Automatic deployments on every push

Other Platforms
This application can be deployed to any platform that supports Node.js:

npm run build
npm run start

Learn More
Next.js Documentation - learn about Next.js features and API

Tailwind CSS - utility-first CSS framework

Zustand Documentation - state management library

React Hook Form - form validation library

Contributing
Follow the established TypeScript and ESLint configurations

Write tests for new features and bug fixes

Ensure all tests pass before submitting PRs

Follow the existing component patterns and state management approach

License
This project is licensed under the MIT License.