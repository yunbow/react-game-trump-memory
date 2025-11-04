import type { Meta, StoryObj } from '@storybook/react';
import { GameInfo } from '../features/memory-game/components/GameInfo';

const meta: Meta<typeof GameInfo> = {
  title: 'MemoryGame/GameInfo',
  component: GameInfo,
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#2d5a3d' },
      ],
    },
  },
  tags: ['autodocs'],
  argTypes: {
    onReset: { action: 'reset' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const GameStarted: Story = {
  args: {
    time: '01:23',
    matchedPairs: 5,
  },
};

export const GameBegin: Story = {
  args: {
    time: '00:00',
    matchedPairs: 0,
  },
};

export const GameNearEnd: Story = {
  args: {
    time: '03:45',
    matchedPairs: 24,
  },
};