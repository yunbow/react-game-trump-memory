import type { Meta, StoryObj } from '@storybook/react';
import { Card } from '../features/memory-game/components/Card';
import { Card as CardType } from '../features/memory-game/types';

const sampleCard: CardType = {
  suit: '♠',
  rank: 'A',
  suitClass: 'spades',
  value: 'A',
  id: '♠-A',
  matched: false,
  flipped: false,
};

const meta: Meta<typeof Card> = {
  title: 'MemoryGame/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    onFlip: { action: 'flipped' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const FaceDown: Story = {
  args: {
    card: sampleCard,
    index: 0,
  },
};

export const FaceUp: Story = {
  args: {
    card: { ...sampleCard, flipped: true },
    index: 0,
  },
};

export const Matched: Story = {
  args: {
    card: { ...sampleCard, flipped: true, matched: true },
    index: 0,
  },
};

export const HeartCard: Story = {
  args: {
    card: {
      ...sampleCard,
      suit: '♥',
      suitClass: 'hearts',
      id: '♥-K',
      rank: 'K',
      value: 'K',
      flipped: true,
    },
    index: 0,
  },
};