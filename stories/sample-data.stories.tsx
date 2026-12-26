import type { Meta, StoryObj } from '@storybook/react-vite';

import {
  branchedState,
  createLargeState,
  linearState,
  repositoryState,
} from '../src/model/fixtures';
import { RepositoryTable } from './repository-table';

const meta = {
  title: 'Sample data/Repository state',
  component: RepositoryTable,
  argTypes: { onSelect: { action: 'onSelect' } },
} satisfies Meta<typeof RepositoryTable>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Linear: Story = { args: linearState };

export const Branched: Story = { args: branchedState };

export const Merged: Story = { args: repositoryState };

export const Large: Story = {
  args: createLargeState(1000),
  parameters: { controls: { disable: true } },
};
