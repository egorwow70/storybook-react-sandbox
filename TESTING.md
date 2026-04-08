# Testing Guide

This project includes comprehensive testing for Storybook components using Vitest and Storybook's built-in testing tools.

## Test Types

### 1. Unit Tests (Vitest)
Component tests using Vitest and React Testing Library.

**Run tests:**
```bash
npm test                # Run tests in watch mode
npm run test:coverage   # Run tests with coverage report
npm run test:ui         # Run tests with UI
```

**Test files:**
- `*.test.tsx` - Unit tests for components
- Located alongside their components

**Example:** `src/components/modals/Modal.test.tsx`

### 2. Interaction Tests (Storybook)
Tests user interactions directly in Storybook stories using play functions.

**Features:**
- Test user interactions (clicks, typing, etc.)
- Assert on component behavior
- Run in the browser context
- Visual feedback in Storybook UI

**Example:** See `Modal.stories.tsx` - `WithInteractionTests` story

```typescript
export const WithInteractionTests: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    // Test interactions
    const closeButton = canvas.getByTestId('modal-close');
    await userEvent.click(closeButton);
    await expect(args.onClose).toHaveBeenCalled();
  },
};
```

### 3. Accessibility Tests (a11y)
Automated accessibility testing using Storybook's a11y addon.

**How to use:**
1. Start Storybook: `npm run storybook`
2. Open any story
3. Check the "Accessibility" tab
4. View violations and passes

**Configure per story:**
```typescript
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

### 4. Storybook Test Runner
Run all interaction tests in headless mode.

```bash
npm run test:storybook
```

This runs all stories with play functions as tests.

## Component Testing Features

### Modal Component
**Tests include:**
- Opens/closes correctly
- Keyboard navigation (Escape key)
- Click outside to close
- ARIA attributes
- Multiple sizes

**Files:**
- `Modal.tsx` - Component
- `Modal.test.tsx` - Unit tests
- `Modal.stories.tsx` - Stories with interaction tests

### Form Component
**Tests include:**
- Field validation
- Email format validation
- Custom validation rules
- Error display
- Form submission
- Required fields

**Advanced features:**
- Real-time validation
- Custom validators
- Accessible error messages
- Touch/blur validation

### Toast Component
**Tests include:**
- Auto-dismiss functionality
- Manual dismiss
- Multiple toast types
- Position variants
- ARIA attributes

## Writing Tests

### Unit Test Pattern
```typescript
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MyComponent } from './MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
```

### Interaction Test Pattern
```typescript
export const WithTest: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Find elements
    const button = canvas.getByRole('button');

    // Interact
    await userEvent.click(button);

    // Assert
    await expect(canvas.getByText('Clicked')).toBeInTheDocument();
  },
};
```

## Best Practices

1. **Test user behavior, not implementation**
   - Use `getByRole`, `getByLabelText`, etc.
   - Avoid testing internal state

2. **Make tests accessible**
   - Use proper ARIA attributes
   - Test keyboard navigation
   - Test screen reader compatibility

3. **Keep tests fast**
   - Mock external dependencies
   - Use `happy-dom` for fast rendering
   - Avoid unnecessary waits

4. **Write descriptive test names**
   - Clearly state what is being tested
   - Use "it should..." format

5. **Test edge cases**
   - Empty states
   - Error states
   - Loading states
   - Disabled states

## Coverage

Run coverage report:
```bash
npm run test:coverage
```

View coverage in `coverage/index.html`

**Goals:**
- 80%+ statement coverage
- 80%+ branch coverage
- Test all user-facing features

## CI/CD Integration

Add to your CI pipeline:
```yaml
- run: npm test -- --run
- run: npm run test:coverage
- run: npm run build-storybook
- run: npm run test:storybook
```

## Tools Used

- **Vitest** - Fast unit test runner
- **React Testing Library** - Component testing utilities
- **@storybook/test** - Interaction testing in Storybook
- **@storybook/addon-a11y** - Accessibility testing
- **Playwright** - Browser automation for test runner
- **happy-dom** - Fast DOM implementation

## Troubleshooting

### Tests timing out
- Increase timeout in `vitest.config.ts`
- Check for infinite loops
- Ensure async operations complete

### Accessibility violations
- Review the a11y panel in Storybook
- Check ARIA attributes
- Verify color contrast
- Test with keyboard navigation

### Interaction tests failing
- Check selectors are correct
- Ensure elements are visible
- Wait for async operations with `waitFor`
- Check console for errors
