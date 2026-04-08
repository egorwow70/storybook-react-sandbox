# Component Documentation

Detailed documentation for all components in the Storybook Sandbox.

## Table of Contents

- [Modal](#modal)
- [Form](#form)
- [Toast](#toast)
- [Button](#button)
- [Card](#card)

---

## Modal

A fully-featured modal dialog component with accessibility support.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isOpen` | `boolean` | - | Controls modal visibility (required) |
| `title` | `string` | - | Modal title (required) |
| `children` | `React.ReactNode` | - | Modal content (required) |
| `onClose` | `() => void` | - | Callback when modal closes (required) |
| `showCloseButton` | `boolean` | `true` | Show X button in header |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Modal size |
| `footer` | `React.ReactNode` | - | Footer content (optional) |

### Features

- ✅ Keyboard support (ESC to close)
- ✅ Click outside to close
- ✅ Focus trap
- ✅ Scroll lock when open
- ✅ Smooth animations
- ✅ Full ARIA support

### Usage

```tsx
import { Modal } from './components/modals/Modal';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Open Modal</button>

      <Modal
        isOpen={isOpen}
        title="Confirm Action"
        onClose={() => setIsOpen(false)}
        footer={
          <>
            <Button label="Cancel" onClick={() => setIsOpen(false)} />
            <Button label="Confirm" primary onClick={handleConfirm} />
          </>
        }
      >
        <p>Are you sure you want to proceed?</p>
      </Modal>
    </>
  );
}
```

### Accessibility

- Uses `role="dialog"` and `aria-modal="true"`
- Properly labeled with `aria-labelledby`
- Keyboard navigation supported
- Focus management
- ESC key to close

---

## Form

Advanced form component with built-in validation.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | - | Form title (optional) |
| `fields` | `FormField[]` | - | Array of field configurations (required) |
| `onSubmit` | `(data: Record<string, string>) => void` | - | Submit callback (required) |
| `submitText` | `string` | `'Submit'` | Submit button text |
| `showErrors` | `boolean` | `true` | Show validation errors |

### FormField Interface

```tsx
interface FormField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'password' | 'number' | 'textarea';
  placeholder?: string;
  required?: boolean;
  validation?: (value: string) => string | null;
}
```

### Features

- ✅ Built-in validation (required, email format)
- ✅ Custom validators
- ✅ Real-time validation on blur
- ✅ Accessible error messages
- ✅ Multiple field types
- ✅ TypeScript support

### Usage

```tsx
import { Form, FormField } from './components/forms/Form';

const fields: FormField[] = [
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    required: true,
  },
  {
    name: 'password',
    label: 'Password',
    type: 'password',
    required: true,
    validation: (value) => {
      if (value.length < 8) {
        return 'Password must be at least 8 characters';
      }
      return null;
    },
  },
];

function LoginForm() {
  const handleSubmit = (data: Record<string, string>) => {
    console.log('Login:', data);
  };

  return (
    <Form
      title="Login"
      fields={fields}
      onSubmit={handleSubmit}
      submitText="Sign In"
    />
  );
}
```

### Validation

**Built-in validators:**
- Required fields
- Email format validation

**Custom validators:**
```tsx
{
  name: 'username',
  label: 'Username',
  type: 'text',
  validation: (value) => {
    if (value.length < 3) {
      return 'Username must be at least 3 characters';
    }
    if (!/^[a-zA-Z0-9_]+$/.test(value)) {
      return 'Username can only contain letters, numbers, and underscores';
    }
    return null; // No error
  },
}
```

---

## Toast

Toast notification system with multiple types and positions.

### Toast Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `type` | `'success' \| 'error' \| 'warning' \| 'info'` | - | Toast type (required) |
| `message` | `string` | - | Toast message (required) |
| `title` | `string` | - | Optional title |
| `duration` | `number` | `5000` | Auto-dismiss duration in ms (0 = no auto-dismiss) |
| `showCloseButton` | `boolean` | `true` | Show close button |
| `onDismiss` | `() => void` | - | Dismiss callback |

### ToastContainer Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `position` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left' \| 'top-center' \| 'bottom-center'` | `'top-right'` | Container position |
| `children` | `React.ReactNode` | - | Toast components |

### Features

- ✅ Multiple types (success, error, warning, info)
- ✅ Auto-dismiss with configurable duration
- ✅ Manual dismiss
- ✅ Multiple positions
- ✅ Stacking support
- ✅ Smooth animations

### Usage

```tsx
import { Toast, ToastContainer } from './components/toasts/Toast';

function App() {
  const [showToast, setShowToast] = useState(false);

  return (
    <>
      <ToastContainer position="top-right">
        {showToast && (
          <Toast
            type="success"
            title="Success!"
            message="Your changes have been saved."
            onDismiss={() => setShowToast(false)}
          />
        )}
      </ToastContainer>

      <button onClick={() => setShowToast(true)}>
        Show Toast
      </button>
    </>
  );
}
```

### Toast Manager Pattern

For complex applications, consider using a toast manager:

```tsx
// toastManager.ts
type ToastConfig = {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  title?: string;
  duration?: number;
};

class ToastManager {
  private listeners: ((toast: ToastConfig) => void)[] = [];

  show(config: ToastConfig) {
    this.listeners.forEach(listener => listener(config));
  }

  subscribe(listener: (toast: ToastConfig) => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }
}

export const toastManager = new ToastManager();
```

---

## Button

Basic button component with variants and sizes.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | - | Button text (required) |
| `primary` | `boolean` | `false` | Primary style |
| `size` | `'small' \| 'medium' \| 'large'` | `'medium'` | Button size |
| `backgroundColor` | `string` | - | Custom background color |
| `onClick` | `() => void` | - | Click handler |

### Usage

```tsx
import { Button } from './components/buttons/Button';

<Button label="Click me" primary size="large" onClick={handleClick} />
```

---

## Card

Card component with multiple variants.

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | - | Card title (required) |
| `description` | `string` | - | Card description |
| `variant` | `'default' \| 'outlined' \| 'elevated'` | `'default'` | Card style |
| `image` | `string` | - | Image URL |
| `footer` | `React.ReactNode` | - | Footer content |
| `onClick` | `() => void` | - | Click handler |

### Usage

```tsx
import { Card } from './components/cards/Card';

<Card
  title="Welcome"
  description="Get started with our platform"
  variant="elevated"
  image="https://example.com/image.jpg"
  footer={<Button label="Learn More" />}
/>
```

---

## Best Practices

### Component Composition

Compose components together for complex UIs:

```tsx
function UserProfile() {
  return (
    <Modal isOpen={isOpen} title="Edit Profile" onClose={onClose}>
      <Form fields={profileFields} onSubmit={handleSubmit}>
        <Card
          title="Avatar"
          description="Upload a new profile picture"
        />
      </Form>
    </Modal>
  );
}
```

### Accessibility

- Always provide accessible labels
- Use semantic HTML
- Test with keyboard navigation
- Check with screen readers
- Maintain color contrast ratios

### Performance

- Use React.memo for expensive components
- Avoid inline functions in render
- Debounce expensive operations
- Lazy load heavy components

### Testing

- Write unit tests for logic
- Add interaction tests for workflows
- Test accessibility
- Verify error states
- Test edge cases

---

## Migration Guide

### From v1 to v2

No breaking changes. All components are backward compatible.

### Adding New Components

1. Create component directory
2. Add TypeScript interface
3. Write component implementation
4. Create stories file
5. Add unit tests
6. Export from index.ts

---

## Support

For issues or questions:
- Check [TESTING.md](./TESTING.md) for testing help
- See [README.md](./README.md) for setup
- Review stories in Storybook
- Check component test files for examples
