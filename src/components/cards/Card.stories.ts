import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { Card } from './Card';

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'outlined', 'elevated'],
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Card Title',
    description: 'This is a default card with some description text to show how it looks.',
  },
};

export const Outlined: Story = {
  args: {
    title: 'Outlined Card',
    description: 'This card has an outlined variant with a colored border.',
    variant: 'outlined',
  },
};

export const Elevated: Story = {
  args: {
    title: 'Elevated Card',
    description: 'This card has an elevated style with a shadow effect.',
    variant: 'elevated',
  },
};

export const WithImage: Story = {
  args: {
    title: 'Card with Image',
    description: 'This card includes an image at the top.',
    image: 'https://via.placeholder.com/400x200',
    variant: 'elevated',
  },
};

export const WithFooter: Story = {
  args: {
    title: 'Card with Footer',
    description: 'This card has a footer section at the bottom.',
    footer: 'Footer content goes here',
    variant: 'elevated',
  },
};

export const Clickable: Story = {
  args: {
    title: 'Clickable Card',
    description: 'Click this card to trigger an action.',
    variant: 'elevated',
    onClick: fn(),
  },
};

export const Complete: Story = {
  args: {
    title: 'Complete Card',
    description: 'This card has all features: image, content, and footer.',
    image: 'https://via.placeholder.com/400x200',
    footer: 'Card footer with additional info',
    variant: 'elevated',
    onClick: fn(),
  },
};
