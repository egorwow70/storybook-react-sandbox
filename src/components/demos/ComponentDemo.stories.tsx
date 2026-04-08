import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn, within, userEvent, expect } from 'storybook/test';
import { useState } from 'react';
import { Button } from '../buttons/Button';
import { Modal } from '../modals/Modal';
import { Form, FormField } from '../forms/Form';
import { Toast, ToastContainer } from '../toasts/Toast';
import { Card } from '../cards/Card';

const meta = {
  title: 'Demos/Component Integration',
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta;

export default meta;

// Demo component that uses multiple components together
const ContactFormDemo = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  const contactFields: FormField[] = [
    {
      name: 'name',
      label: 'Name',
      type: 'text',
      placeholder: 'Your name',
      required: true,
    },
    {
      name: 'email',
      label: 'Email',
      type: 'email',
      placeholder: 'your.email@example.com',
      required: true,
    },
    {
      name: 'subject',
      label: 'Subject',
      type: 'text',
      placeholder: 'Message subject',
      required: true,
    },
    {
      name: 'message',
      label: 'Message',
      type: 'textarea',
      placeholder: 'Your message...',
      required: true,
    },
  ];

  const handleSubmit = (data: Record<string, string>) => {
    console.log('Form submitted:', data);
    setIsModalOpen(false);
    setToastMessage(`Thank you, ${data.name}! We'll be in touch soon.`);
    setToastType('success');
    setShowToast(true);
  };

  return (
    <div style={{ padding: '40px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <ToastContainer position="top-right">
        {showToast && (
          <Toast
            type={toastType}
            title={toastType === 'success' ? 'Success!' : 'Error'}
            message={toastMessage}
            onDismiss={() => setShowToast(false)}
          />
        )}
      </ToastContainer>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ marginBottom: '40px', fontSize: '32px', color: '#111827' }}>
          Component Integration Demo
        </h1>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          <Card
            title="Contact Us"
            description="Have questions? Fill out our contact form and we'll get back to you as soon as possible."
            variant="elevated"
            footer={
              <Button
                label="Open Contact Form"
                primary
                onClick={() => setIsModalOpen(true)}
              />
            }
          />

          <Card
            title="Quick Actions"
            description="Test out different notification types with these quick action buttons."
            variant="outlined"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
              <Button
                label="Show Success Toast"
                onClick={() => {
                  setToastMessage('Operation completed successfully!');
                  setToastType('success');
                  setShowToast(true);
                }}
              />
              <Button
                label="Show Error Toast"
                onClick={() => {
                  setToastMessage('An error occurred. Please try again.');
                  setToastType('error');
                  setShowToast(true);
                }}
              />
            </div>
          </Card>

          <Card
            title="Modal Example"
            description="Modals are great for focused interactions like forms, confirmations, or detailed views."
            variant="elevated"
            image="https://via.placeholder.com/400x200/3b82f6/ffffff?text=Modal+Demo"
          />
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        title="Contact Form"
        onClose={() => setIsModalOpen(false)}
        size="medium"
        footer={
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', width: '100%' }}>
            <Button label="Cancel" onClick={() => setIsModalOpen(false)} />
          </div>
        }
      >
        <Form
          fields={contactFields}
          onSubmit={handleSubmit}
          submitText="Send Message"
        />
      </Modal>
    </div>
  );
};

// Stories
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <ContactFormDemo />,
};

export const WithInteractionTest: Story = {
  render: () => <ContactFormDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Find and click the "Open Contact Form" button
    const openButton = canvas.getByText('Open Contact Form');
    await userEvent.click(openButton);

    // Wait for modal to appear
    await expect(canvas.getByText('Contact Form')).toBeInTheDocument();

    // Verify form fields are present
    await expect(canvas.getByLabelText(/name/i)).toBeInTheDocument();
    await expect(canvas.getByLabelText(/email/i)).toBeInTheDocument();
  },
};

export const ToastNotifications: Story = {
  render: () => <ContactFormDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Test success toast
    const successButton = canvas.getByText('Show Success Toast');
    await userEvent.click(successButton);

    // Verify toast appears
    await expect(canvas.getByText(/operation completed successfully/i)).toBeInTheDocument();
  },
};
