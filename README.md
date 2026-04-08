# Storybook Sandbox

A comprehensive Storybook setup with advanced components and testing features built with React, TypeScript, and Vite.

## Features

### 🎯 Advanced Components

#### 🔘 Button
Basic button component with variants (primary, secondary) and sizes (small, medium, large).

#### 🎴 Card
Card component with multiple variants (default, outlined, elevated), images, and footers.

#### 📝 Form
Advanced form component with:
- Built-in validation (required fields, email format)
- Custom validators support
- Real-time error display
- Accessible error messages with ARIA attributes
- Multiple field types (text, email, password, number, textarea)
- Touch/blur validation

#### 🪟 Modal
Fully-featured modal dialog with:
- Keyboard support (ESC to close)
- Click outside to close
- Multiple sizes (small, medium, large)
- Customizable footer
- Smooth animations
- Full accessibility support (ARIA attributes, focus management)

#### 🔔 Toast
Toast notification system with:
- Multiple types (success, error, warning, info)
- Auto-dismiss with configurable duration
- Manual dismiss option
- Multiple positions (top-right, top-left, bottom-right, bottom-left, top-center, bottom-center)
- Toast container for stacking multiple toasts
- Smooth slide animations

#### 📧 Input, Header, Page, UserCard
Additional UI components for building interfaces.

## 🚀 Getting Started

### Installation
```bash
npm install
```

### Development
```bash
# Start Vite dev server
npm run dev

# Start Storybook
npm run storybook
```

### Testing

See [TESTING.md](./TESTING.md) for comprehensive testing guide.

```bash
# Unit tests
npm test                  # Watch mode
npm run test:ui          # With Vitest UI
npm run test:coverage    # With coverage report

# Interaction tests (Storybook)
npm run storybook        # View and run tests in browser
npm run test:storybook   # Headless test runner
```

### Build
```bash
# Build app
npm run build

# Build Storybook
npm run build-storybook
```

## 📁 Project Structure

```
src/
├── components/
│   ├── buttons/
│   │   ├── Button.tsx
│   │   ├── Button.stories.ts
│   │   └── button.css
│   ├── modals/
│   │   ├── Modal.tsx
│   │   ├── Modal.test.tsx
│   │   ├── Modal.stories.tsx
│   │   └── modal.css
│   ├── forms/
│   │   ├── Form.tsx
│   │   ├── Form.test.tsx
│   │   ├── Form.stories.tsx
│   │   └── form.css
│   ├── toasts/
│   │   ├── Toast.tsx
│   │   ├── Toast.test.tsx
│   │   ├── Toast.stories.tsx
│   │   └── toast.css
│   └── index.ts         # Component exports
└── ...

.storybook/
├── main.ts              # Storybook configuration
├── preview.ts           # Global settings & decorators
└── test-runner.ts       # Test runner config

vitest.config.ts         # Vitest configuration
vitest.setup.ts          # Test setup file
TESTING.md               # Comprehensive testing guide
```

## 🧪 Testing Features

### 1. Unit Tests (Vitest)
- Fast, modern test runner built on top of Vite
- React Testing Library integration
- Coverage reporting with v8
- Happy DOM for fast rendering

**Example:**
```tsx
it('renders correctly', () => {
  render(<Modal isOpen title="Test" onClose={fn()}>Content</Modal>);
  expect(screen.getByText('Test')).toBeInTheDocument();
});
```

### 2. Interaction Tests (Storybook)
- Test user interactions directly in stories
- Visual feedback in Storybook UI
- Play functions with assertions
- Use real browser APIs

**Example:**
```tsx
export const WithTest: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');
    await userEvent.click(button);
    await expect(canvas.getByText('Clicked')).toBeInTheDocument();
  },
};
```

### 3. Accessibility Tests (a11y)
- Automated WCAG compliance checks
- Built into Storybook with @storybook/addon-a11y
- Tests color contrast, ARIA attributes, keyboard navigation
- Per-story configuration

**Example:**
```tsx
export const AccessibilityTest: Story = {
  parameters: {
    a11y: {
      config: {
        rules: [
          { id: 'color-contrast', enabled: true },
          { id: 'aria-roles', enabled: true },
        ],
      },
    },
  },
};
```

### 4. Test Runner
- Run all interaction tests in headless mode
- Powered by Playwright
- CI/CD ready
- Automatic screenshot capture on failures

## 🛠️ Key Technologies

- **React 19** - Latest React with improved hooks and server components
- **TypeScript 6** - Type safety and better DX
- **Vite 8** - Lightning-fast build tool
- **Storybook 10** - Component development and documentation
- **Vitest 4** - Modern unit testing framework
- **React Testing Library** - User-centric component testing
- **Playwright** - Browser automation for E2E tests
- **@storybook/addon-a11y** - Accessibility testing
- **@storybook/addon-vitest** - Vitest integration for Storybook

## 📝 Component Development Workflow

1. **Create Component**
   ```tsx
   // MyComponent.tsx
   export interface MyComponentProps {
     /** Component title */
     title: string;
   }

   export const MyComponent = ({ title }: MyComponentProps) => {
     return <div className="my-component">{title}</div>;
   };
   ```

2. **Write Stories**
   ```tsx
   // MyComponent.stories.tsx
   import type { Meta, StoryObj } from '@storybook/react-vite';
   import { MyComponent } from './MyComponent';

   const meta = {
     title: 'Components/MyComponent',
     component: MyComponent,
     tags: ['autodocs'],
   } satisfies Meta<typeof MyComponent>;

   export default meta;
   type Story = StoryObj<typeof meta>;

   export const Default: Story = {
     args: { title: 'Hello World' },
   };
   ```

3. **Add Unit Tests**
   ```tsx
   // MyComponent.test.tsx
   import { describe, it, expect } from 'vitest';
   import { render, screen } from '@testing-library/react';
   import { MyComponent } from './MyComponent';

   describe('MyComponent', () => {
     it('renders title', () => {
       render(<MyComponent title="Test" />);
       expect(screen.getByText('Test')).toBeInTheDocument();
     });
   });
   ```

4. **Add Interaction Tests**
   ```tsx
   export const WithInteraction: Story = {
     args: { title: 'Interactive' },
     play: async ({ canvasElement }) => {
       const canvas = within(canvasElement);
       await expect(canvas.getByText('Interactive')).toBeInTheDocument();
     },
   };
   ```

## 📚 Scripts Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server (port 5173) |
| `npm run build` | Build production app |
| `npm run preview` | Preview production build |
| `npm run storybook` | Start Storybook dev server (port 6006) |
| `npm run build-storybook` | Build static Storybook |
| `npm test` | Run unit tests in watch mode |
| `npm run test:ui` | Run tests with Vitest UI |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run test:storybook` | Run Storybook test runner (headless) |
| `npm run lint` | Run ESLint |

## ✨ Best Practices

### Component Design
- Keep components small and focused on a single responsibility
- Use TypeScript interfaces for all props
- Document props with JSDoc comments
- Export both component and prop types
- Use semantic HTML elements
- Ensure keyboard accessibility

### Stories
- Create stories for all component variants and states
- Use `autodocs` tag for automatic documentation
- Add interaction tests for critical user flows
- Include accessibility tests
- Use descriptive story names
- Group related stories under a common title

### Testing
- Write unit tests for component logic and rendering
- Use interaction tests for user workflows
- Check accessibility compliance
- Maintain 80%+ code coverage
- Test error states and edge cases
- Use data-testid sparingly, prefer semantic queries

### Styling
- Use CSS files or CSS modules
- Keep styles scoped to components
- Support theming via CSS variables
- Ensure responsive design
- Test with different viewport sizes
- Maintain consistent design tokens

## 🎓 Learning Resources

- [Storybook Documentation](https://storybook.js.org/docs)
- [Vitest Documentation](https://vitest.dev)
- [React Testing Library](https://testing-library.com/react)
- [Playwright Documentation](https://playwright.dev)
- [Testing Guide](./TESTING.md)

## 📄 License

MIT

---

Built with ❤️ using React, TypeScript, Vite, and Storybook
