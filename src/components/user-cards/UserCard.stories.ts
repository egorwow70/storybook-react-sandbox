import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { UserCard } from './UserCard';

const meta = {
  title: 'Components/UserCard',
  component: UserCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof UserCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Admin: Story = {
  args: {
    user: {
      id: '1',
      name: 'John Doe',
      email: 'john.doe@example.com',
      role: 'admin',
    },
    onEdit: fn(),
    onDelete: fn(),
  },
};

export const RegularUser: Story = {
  args: {
    user: {
      id: '2',
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      role: 'user',
    },
    onEdit: fn(),
    onDelete: fn(),
  },
};

export const Guest: Story = {
  args: {
    user: {
      id: '3',
      name: 'Guest User',
      email: 'guest@example.com',
      role: 'guest',
    },
    onEdit: fn(),
    onDelete: fn(),
  },
};

export const WithAvatar: Story = {
  args: {
    user: {
      id: '4',
      name: 'Alice Johnson',
      email: 'alice@example.com',
      role: 'user',
      avatar: 'https://i.pravatar.cc/150?img=1',
    },
    onEdit: fn(),
    onDelete: fn(),
  },
};

export const NoActions: Story = {
  args: {
    user: {
      id: '5',
      name: 'Bob Wilson',
      email: 'bob@example.com',
      role: 'user',
    },
  },
};

export const EditOnly: Story = {
  args: {
    user: {
      id: '6',
      name: 'Charlie Brown',
      email: 'charlie@example.com',
      role: 'admin',
      avatar: 'https://i.pravatar.cc/150?img=5',
    },
    onEdit: fn(),
  },
};
