import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Form, FormField } from './Form';

describe('Form', () => {
  const basicFields: FormField[] = [
    {
      name: 'name',
      label: 'Name',
      type: 'text',
      required: true,
    },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      required: true,
    },
  ];

  it('renders all fields', () => {
    render(<Form fields={basicFields} onSubmit={vi.fn()} />);

    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  });

  it('shows required indicator for required fields', () => {
    render(<Form fields={basicFields} onSubmit={vi.fn()} />);

    const requiredIndicators = screen.getAllByText('*');
    expect(requiredIndicators).toHaveLength(2);
  });

  it('shows validation errors on submit when fields are empty', async () => {
    render(<Form fields={basicFields} onSubmit={vi.fn()} />);

    const submitButton = screen.getByRole('button', { name: /submit/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
      expect(screen.getByText('Email is required')).toBeInTheDocument();
    });
  });

  it('validates email format', async () => {
    const user = userEvent.setup();
    render(<Form fields={basicFields} onSubmit={vi.fn()} />);

    const emailInput = screen.getByLabelText(/email/i);
    await user.type(emailInput, 'invalid-email');
    await user.tab(); // Trigger blur

    await waitFor(() => {
      expect(
        screen.getByText('Please enter a valid email address')
      ).toBeInTheDocument();
    });
  });

  it('calls onSubmit with form data when valid', async () => {
    const onSubmit = vi.fn();
    const user = userEvent.setup();
    render(<Form fields={basicFields} onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText(/name/i), 'John Doe');
    await user.type(screen.getByLabelText(/email/i), 'john@example.com');

    const submitButton = screen.getByRole('button', { name: /submit/i });
    await user.click(submitButton);

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledWith({
        name: 'John Doe',
        email: 'john@example.com',
      });
    });
  });

  it('does not call onSubmit when validation fails', async () => {
    const onSubmit = vi.fn();
    render(<Form fields={basicFields} onSubmit={onSubmit} />);

    const submitButton = screen.getByRole('button', { name: /submit/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText('Name is required')).toBeInTheDocument();
    });

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('applies custom validation', async () => {
    const user = userEvent.setup();
    const fields: FormField[] = [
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

    render(<Form fields={fields} onSubmit={vi.fn()} />);

    const passwordInput = screen.getByLabelText(/password/i);
    await user.type(passwordInput, 'short');
    await user.tab();

    await waitFor(() => {
      expect(
        screen.getByText('Password must be at least 8 characters')
      ).toBeInTheDocument();
    });
  });

  it('renders textarea for textarea type', () => {
    const fields: FormField[] = [
      {
        name: 'message',
        label: 'Message',
        type: 'textarea',
      },
    ];

    render(<Form fields={fields} onSubmit={vi.fn()} />);

    const textarea = screen.getByLabelText(/message/i);
    expect(textarea.tagName).toBe('TEXTAREA');
  });

  it('uses custom submit button text', () => {
    render(
      <Form
        fields={basicFields}
        onSubmit={vi.fn()}
        submitText="Send Form"
      />
    );

    expect(screen.getByRole('button', { name: 'Send Form' })).toBeInTheDocument();
  });

  it('has correct ARIA attributes for errors', async () => {
    const user = userEvent.setup();
    render(<Form fields={basicFields} onSubmit={vi.fn()} />);

    const nameInput = screen.getByLabelText(/name/i);
    await user.click(nameInput);
    await user.tab(); // Trigger blur without typing

    await waitFor(() => {
      expect(nameInput).toHaveAttribute('aria-invalid', 'true');
      expect(nameInput).toHaveAttribute('aria-describedby', 'name-error');
    });
  });
});
