import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn, expect, within, userEvent } from 'storybook/test';
import { Modal } from './Modal';
import { Button } from '../buttons/Button';
import { useState } from 'react';

const meta = {
  title: 'Components/Modal',
  component: Modal,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

// Wrapper component to handle state
const ModalWrapper = (args: any) => {
  const [isOpen, setIsOpen] = useState(args.isOpen);

  return (
    <div>
      <Button label="Open Modal" onClick={() => setIsOpen(true)} />
      <Modal {...args} isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
};

export const Default: Story = {
  args: {
    isOpen: true,
    title: 'Default Modal',
    children: <p>This is a basic modal with default settings.</p>,
    onClose: fn(),
  },
};

export const Small: Story = {
  args: {
    isOpen: true,
    title: 'Small Modal',
    size: 'small',
    children: <p>This is a small sized modal.</p>,
    onClose: fn(),
  },
};

export const Large: Story = {
  args: {
    isOpen: true,
    title: 'Large Modal',
    size: 'large',
    children: (
      <div>
        <p>This is a large modal with more content.</p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
      </div>
    ),
    onClose: fn(),
  },
};

export const WithFooter: Story = {
  args: {
    isOpen: true,
    title: 'Modal with Footer',
    children: <p>This modal has a footer with action buttons.</p>,
    footer: (
      <>
        <Button label="Cancel" onClick={fn()} />
        <Button label="Confirm" primary onClick={fn()} />
      </>
    ),
    onClose: fn(),
  },
};

export const NoCloseButton: Story = {
  args: {
    isOpen: true,
    title: 'Modal without Close Button',
    showCloseButton: false,
    children: <p>This modal doesn't have a close button in the header.</p>,
    footer: <Button label="Close" onClick={fn()} />,
    onClose: fn(),
  },
};

export const LongContent: Story = {
  args: {
    isOpen: true,
    title: 'Modal with Long Content',
    children: (
      <div>
        {Array.from({ length: 20 }, (_, i) => (
          <p key={i}>
            Paragraph {i + 1}: Lorem ipsum dolor sit amet, consectetur
            adipiscing elit. Sed do eiusmod tempor incididunt ut labore et
            dolore magna aliqua.
          </p>
        ))}
      </div>
    ),
    onClose: fn(),
  },
};

// Interactive story with state management
export const Interactive: Story = {
  render: ModalWrapper,
  args: {
    isOpen: false,
    title: 'Interactive Modal',
    children: (
      <div>
        <p>This modal can be opened and closed interactively.</p>
        <p>Try clicking outside or pressing Escape to close it.</p>
      </div>
    ),
    onClose: fn(),
  },
};

// Story with interaction tests
export const WithInteractionTests: Story = {
  args: {
    isOpen: true,
    title: 'Modal with Tests',
    children: <p>Testing modal interactions...</p>,
    onClose: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    // Check if modal is visible
    const modal = canvas.getByTestId('modal');
    await expect(modal).toBeInTheDocument();

    // Check title
    const title = canvas.getByText('Modal with Tests');
    await expect(title).toBeInTheDocument();

    // Test close button click
    const closeButton = canvas.getByTestId('modal-close');
    await userEvent.click(closeButton);
    await expect(args.onClose).toHaveBeenCalled();
  },
};

// Accessibility test story
export const AccessibilityTest: Story = {
  args: {
    isOpen: true,
    title: 'Accessibility Test Modal',
    children: <p>This modal is tested for accessibility compliance.</p>,
    onClose: fn(),
  },
  parameters: {
    a11y: {
      config: {
        rules: [
          {
            id: 'color-contrast',
            enabled: true,
          },
          {
            id: 'aria-roles',
            enabled: true,
          },
        ],
      },
    },
  },
};
