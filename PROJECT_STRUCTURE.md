# Project Architecture

This project follows a clean, scalable architecture for React applications with TypeScript and Storybook.

## Folder Structure

```
src/
├── components/          # Reusable UI components
│   ├── buttons/
│   │   ├── Button.tsx
│   │   ├── button.css
│   │   ├── Button.stories.ts
│   │   └── index.ts
│   ├── cards/
│   │   ├── Card.tsx
│   │   ├── Card.css
│   │   ├── Card.stories.ts
│   │   └── index.ts
│   ├── inputs/
│   │   ├── Input.tsx
│   │   ├── Input.css
│   │   ├── Input.stories.ts
│   │   └── index.ts
│   ├── user-cards/
│   │   ├── UserCard.tsx
│   │   ├── UserCard.css
│   │   ├── UserCard.stories.ts
│   │   └── index.ts
│   ├── headers/
│   │   ├── Header.tsx
│   │   ├── header.css
│   │   ├── Header.stories.ts
│   │   └── index.ts
│   ├── pages/
│   │   ├── Page.tsx
│   │   ├── page.css
│   │   ├── Page.stories.ts
│   │   └── index.ts
│   └── index.ts        # Main barrel export
│
├── hooks/              # Custom React hooks
│   ├── useLocalStorage.ts
│   └── index.ts
│
├── models/             # TypeScript interfaces and types
│   ├── User.ts
│   └── index.ts
│
├── providers/          # Context providers
│   ├── ThemeProvider.tsx
│   └── index.ts
│
├── services/           # API services and business logic
│   ├── userService.ts
│   └── index.ts
│
├── utils/              # Helper functions
│   ├── formatDate.ts
│   └── index.ts
│
└── stories/            # Storybook documentation
    ├── assets/
    └── Configure.mdx
```

## Architecture Principles

### 1. Components (`src/components/`)
- **Purpose**: Reusable UI components
- **Convention**: Each component lives in its own folder with all related files
- **Structure**:
  ```
  buttons/
    ├── Button.tsx        # Component logic
    ├── button.css        # Component styles
    ├── Button.stories.ts # Storybook stories
    └── index.ts          # Barrel export
  ```
- **Exports**: Use barrel exports via `index.ts` at both component and main level

### 2. Hooks (`src/hooks/`)
- **Purpose**: Custom React hooks for shared logic
- **Convention**: Prefix with `use` (e.g., `useLocalStorage`)
- **Example**: State management, side effects, API calls

### 3. Models (`src/models/`)
- **Purpose**: TypeScript interfaces and type definitions
- **Convention**: One file per domain model
- **Example**: `User.ts` contains `User` and `UserProfile` interfaces

### 4. Providers (`src/providers/`)
- **Purpose**: React Context providers for global state
- **Convention**: Provider component + custom hook
- **Example**: `ThemeProvider` + `useTheme` hook

### 5. Services (`src/services/`)
- **Purpose**: API calls and business logic
- **Convention**: One service per domain (e.g., `userService`)
- **Pattern**: Class or object with methods

### 6. Utils (`src/utils/`)
- **Purpose**: Pure utility functions
- **Convention**: Small, testable functions
- **Example**: `formatDate`, `validateEmail`

## Import Examples

```typescript
// Component imports (barrel export)
import { Button, Card, Input } from './components';

// Individual imports
import { useLocalStorage } from './hooks';
import { User } from './models';
import { userService } from './services';
import { formatDate } from './utils';
import { ThemeProvider, useTheme } from './providers';
```

## Storybook Integration

Each component has a corresponding `.stories.ts` file:

```typescript
// Button.stories.ts
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './Button';

const meta = {
  title: 'Components/Button',  // Sidebar location
  component: Button,
  tags: ['autodocs'],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    label: 'Button',
  },
};
```

## Running the Project

```bash
# Development server
npm run dev

# Storybook
npm run storybook

# Build for production
npm run build

# Preview production build
npm run preview
```

## Adding New Components

1. Create component folder: `src/components/my-component/`
2. Create component file: `src/components/my-component/MyComponent.tsx`
3. Create styles: `src/components/my-component/MyComponent.css`
4. Create stories: `src/components/my-component/MyComponent.stories.ts`
5. Create barrel export: `src/components/my-component/index.ts`
6. Export from main: `src/components/index.ts`
7. Run Storybook to see your component

Example:
```bash
mkdir src/components/my-component
# Then create MyComponent.tsx, MyComponent.css, MyComponent.stories.ts, and index.ts
```

## Best Practices

1. **Folder per Component**: Each component in its own folder with all related files
2. **Co-location**: Keep tsx, css, stories, and tests together
3. **Barrel Exports**: Use index.ts at both component and main level for clean imports
4. **Type Safety**: Define proper TypeScript interfaces
5. **Stories**: Write multiple stories per component (different states)
6. **Separation of Concerns**: Keep business logic in services, not components
7. **Naming**: Use kebab-case for folders, PascalCase for components
