import type { Meta, StoryObj } from '@storybook/react';
import { Text } from '../components/Text';

const meta: Meta<typeof Text> = {
  title: 'Components/Text',
  component: Text,
  parameters: {
    layout: 'centered',
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#2d5a3d' },
        { name: 'light', value: '#ffffff' },
      ],
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Title: Story = {
  args: {
    variant: 'title',
    children: 'トランプ_神経衰弱',
  },
};

export const Timer: Story = {
  args: {
    variant: 'timer',
    children: '時間: 02:45',
  },
};

export const Matches: Story = {
  args: {
    variant: 'matches',
    children: 'ペア: 12/26',
  },
};

export const CompletionTitle: Story = {
  args: {
    variant: 'completion-title',
    children: '🎉 おめでとうございます！ 🎉',
  },
};

export const CompletionText: Story = {
  args: {
    variant: 'completion-text',
    children: '全てのペアを見つけました！',
  },
};