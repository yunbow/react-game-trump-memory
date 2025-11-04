import type { Meta, StoryObj } from '@storybook/react';
import { CompletionModal } from '../features/memory-game/components/CompletionModal';

const meta: Meta<typeof CompletionModal> = {
  title: 'MemoryGame/CompletionModal',
  component: CompletionModal,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onPlayAgain: { action: 'play again' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Visible: Story = {
  args: {
    isVisible: true,
    finalTime: '02:45',
  },
};

export const Hidden: Story = {
  args: {
    isVisible: false,
    finalTime: '02:45',
  },
};