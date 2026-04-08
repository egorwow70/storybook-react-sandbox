import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn, expect, within, userEvent, waitFor } from 'storybook/test';
import { Form, FormField } from './Form';

const meta = {
  title: 'Components/Form',
  component: Form,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    onSubmit: fn(),
  },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

const basicFields: FormField[] = [
  {
    name: 'name',
    label: 'Name',
    type: 'text',
    placeholder: 'Enter your name',
    required: true,
  },
  {
    name: 'email',
    label: 'Email',
    type: 'email',
    placeholder: 'Enter your email',
    required: true,
  },
];

export const Default: Story = {
  args: {
    title: 'Contact Form',
    fields: basicFields,
  },
};

export const LoginForm: Story = {
  args: {
    title: 'Login',
    fields: [
      {
        name: 'email',
        label: 'Email',
        type: 'email',
        placeholder: 'Enter your email',
        required: true,
      },
      {
        name: 'password',
        label: 'Password',
        type: 'password',
        placeholder: 'Enter your password',
        required: true,
      },
    ],
    submitText: 'Sign In',
  },
};

export const CompleteForm: Story = {
  args: {
    title: 'User Registration',
    fields: [
      {
        name: 'firstName',
        label: 'First Name',
        type: 'text',
        placeholder: 'John',
        required: true,
      },
      {
        name: 'lastName',
        label: 'Last Name',
        type: 'text',
        placeholder: 'Doe',
        required: true,
      },
      {
        name: 'email',
        label: 'Email Address',
        type: 'email',
        placeholder: 'john.doe@example.com',
        required: true,
      },
      {
        name: 'phone',
        label: 'Phone Number',
        type: 'text',
        placeholder: '+1234567890',
      },
      {
        name: 'message',
        label: 'Message',
        type: 'textarea',
        placeholder: 'Tell us about yourself...',
        required: true,
      },
    ],
    submitText: 'Register',
  },
};

export const WithCustomValidation: Story = {
  args: {
    title: 'Password Reset',
    fields: [
      {
        name: 'password',
        label: 'New Password',
        type: 'password',
        placeholder: 'Enter new password',
        required: true,
        validation: (value) => {
          if (value.length < 8) {
            return 'Password must be at least 8 characters';
          }
          if (!/[A-Z]/.test(value)) {
            return 'Password must contain at least one uppercase letter';
          }
          if (!/[0-9]/.test(value)) {
            return 'Password must contain at least one number';
          }
          return null;
        },
      },
      {
        name: 'confirmPassword',
        label: 'Confirm Password',
        type: 'password',
        placeholder: 'Confirm your password',
        required: true,
      },
    ],
    submitText: 'Reset Password',
  },
};

export const FeedbackForm: Story = {
  args: {
    title: 'Send Feedback',
    fields: [
      {
        name: 'name',
        label: 'Name',
        type: 'text',
        placeholder: 'Your name (optional)',
      },
      {
        name: 'email',
        label: 'Email',
        type: 'email',
        placeholder: 'your.email@example.com',
        required: true,
      },
      {
        name: 'rating',
        label: 'Rating',
        type: 'number',
        placeholder: '1-5',
      },
      {
        name: 'feedback',
        label: 'Your Feedback',
        type: 'textarea',
        placeholder: 'Share your thoughts...',
        required: true,
      },
    ],
    submitText: 'Submit Feedback',
  },
};

// Story with interaction tests
export const WithValidationTests: Story = {
  args: {
    title: 'Test Form',
    fields: basicFields,
    submitText: 'Submit',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    // Try to submit empty form
    const submitButton = canvas.getByText('Submit');
    await userEvent.click(submitButton);

    // Check that validation errors appear
    await waitFor(() => {
      expect(canvas.getByText('Name is required')).toBeInTheDocument();
      expect(canvas.getByText('Email is required')).toBeInTheDocument();
    });

    // Verify form was not submitted
    await expect(args.onSubmit).not.toHaveBeenCalled();
  },
};

export const WithSuccessfulSubmit: Story = {
  args: {
    title: 'Test Form',
    fields: basicFields,
    submitText: 'Submit',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    // Fill in the form
    const nameInput = canvas.getByPlaceholderText('Enter your name');
    await userEvent.type(nameInput, 'John Doe');

    const emailInput = canvas.getByPlaceholderText('Enter your email');
    await userEvent.type(emailInput, 'john@example.com');

    // Submit the form
    const submitButton = canvas.getByText('Submit');
    await userEvent.click(submitButton);

    // Verify form was submitted with correct data
    await waitFor(() => {
      expect(args.onSubmit).toHaveBeenCalledWith({
        name: 'John Doe',
        email: 'john@example.com',
      });
    });
  },
};

export const EmailValidationTest: Story = {
  args: {
    title: 'Email Test',
    fields: [
      {
        name: 'email',
        label: 'Email',
        type: 'email',
        required: true,
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const emailInput = canvas.getByRole('textbox', { name: /email/i });

    // Test invalid email
    await userEvent.type(emailInput, 'invalid-email');
    await userEvent.tab(); // Trigger blur

    await waitFor(() => {
      expect(
        canvas.getByText('Please enter a valid email address')
      ).toBeInTheDocument();
    });

    // Clear and test valid email
    await userEvent.clear(emailInput);
    await userEvent.type(emailInput, 'valid@example.com');
    await userEvent.tab();

    await waitFor(() => {
      expect(
        canvas.queryByText('Please enter a valid email address')
      ).not.toBeInTheDocument();
    });
  },
};
