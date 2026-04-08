import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn, expect, within, userEvent, waitFor } from 'storybook/test';
import { Toast, ToastContainer } from './Toast';

const meta = {
  title: 'Components/Toast',
  component: Toast,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['success', 'error', 'warning', 'info'],
    },
  },
  decorators: [
    (Story) => (
      <ToastContainer position="top-right">
        <Story />
      </ToastContainer>
    ),
  ],
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: {
    type: 'success',
    message: 'Your changes have been saved successfully!',
    onDismiss: fn(),
  },
};

export const Error: Story = {
  args: {
    type: 'error',
    message: 'An error occurred while processing your request.',
    onDismiss: fn(),
  },
};

export const Warning: Story = {
  args: {
    type: 'warning',
    message: 'Your session will expire in 5 minutes.',
    onDismiss: fn(),
  },
};

export const Info: Story = {
  args: {
    type: 'info',
    message: 'A new version of the app is available.',
    onDismiss: fn(),
  },
};

export const WithTitle: Story = {
  args: {
    type: 'success',
    title: 'Success!',
    message: 'Your profile has been updated.',
    onDismiss: fn(),
  },
};

export const LongMessage: Story = {
  args: {
    type: 'info',
    title: 'Information',
    message:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
    onDismiss: fn(),
  },
};

export const NoAutoClose: Story = {
  args: {
    type: 'warning',
    title: 'Important',
    message: 'This notification will not auto-dismiss.',
    duration: 0,
    onDismiss: fn(),
  },
};

export const NoCloseButton: Story = {
  args: {
    type: 'info',
    message: 'This toast has no close button.',
    showCloseButton: false,
    duration: 0,
    onDismiss: fn(),
  },
};

export const QuickDismiss: Story = {
  args: {
    type: 'success',
    message: 'This will dismiss in 2 seconds.',
    duration: 2000,
    onDismiss: fn(),
  },
};

// Multiple toasts demo
export const MultipleToasts: Story = {
  decorators: [
    () => (
      <ToastContainer position="top-right">
        <Toast
          type="success"
          title="Success"
          message="Operation completed successfully."
          duration={0}
          onDismiss={fn()}
        />
        <Toast
          type="error"
          title="Error"
          message="Something went wrong."
          duration={0}
          onDismiss={fn()}
        />
        <Toast
          type="warning"
          title="Warning"
          message="Please review your changes."
          duration={0}
          onDismiss={fn()}
        />
        <Toast
          type="info"
          message="New updates available."
          duration={0}
          onDismiss={fn()}
        />
      </ToastContainer>
    ),
  ],
};

// Different positions demo
export const BottomLeft: Story = {
  decorators: [
    (Story) => (
      <ToastContainer position="bottom-left">
        <Story />
      </ToastContainer>
    ),
  ],
  args: {
    type: 'success',
    message: 'Toast in bottom-left position.',
    duration: 0,
    onDismiss: fn(),
  },
};

export const TopCenter: Story = {
  decorators: [
    (Story) => (
      <ToastContainer position="top-center">
        <Story />
      </ToastContainer>
    ),
  ],
  args: {
    type: 'info',
    message: 'Toast in top-center position.',
    duration: 0,
    onDismiss: fn(),
  },
};

// Story with interaction tests
export const WithDismissTest: Story = {
  args: {
    type: 'success',
    message: 'Click the close button to dismiss.',
    duration: 0,
    onDismiss: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    // Verify toast is visible
    const toast = canvas.getByTestId('toast');
    await expect(toast).toBeInTheDocument();

    // Click close button
    const closeButton = canvas.getByTestId('toast-close');
    await userEvent.click(closeButton);

    // Wait for dismiss callback
    await waitFor(() => {
      expect(args.onDismiss).toHaveBeenCalled();
    });
  },
};

export const AutoDismissTest: Story = {
  args: {
    type: 'info',
    message: 'This will auto-dismiss in 1 second.',
    duration: 1000,
    onDismiss: fn(),
  },
  play: async ({ args }) => {
    // Wait for auto-dismiss
    await waitFor(
      () => {
        expect(args.onDismiss).toHaveBeenCalled();
      },
      { timeout: 2000 }
    );
  },
};

// Accessibility test
export const AccessibilityTest: Story = {
  args: {
    type: 'success',
    title: 'Accessible Toast',
    message: 'This toast is tested for accessibility.',
    duration: 0,
    onDismiss: fn(),
  },
  parameters: {
    a11y: {
      config: {
        rules: [
          {
            id: 'color-contrast',
            enabled: true,
          },
        ],
      },
    },
  },
};
