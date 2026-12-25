import { useState } from 'react';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';

interface ToggleProps {
  onToggle: (isOn: boolean) => void;
}

const Toggle = ({ onToggle }: ToggleProps) => {
  const [isOn, setIsOn] = useState(false);

  const handleClick = () => {
    setIsOn(!isOn);
    onToggle(!isOn);
  };

  return (
    <button aria-pressed={isOn} onClick={handleClick}>
      Toggle
    </button>
  );
};

test('renders, handles a user event and matches with jest-dom', async () => {
  const user = userEvent.setup();
  const handleToggle = vi.fn();

  render(<Toggle onToggle={handleToggle} />);

  const button = screen.getByRole('button', { name: 'Toggle' });

  expect(button).toHaveAttribute('aria-pressed', 'false');

  await user.click(button);

  expect(button).toHaveAttribute('aria-pressed', 'true');
  expect(handleToggle).toHaveBeenCalledExactlyOnceWith(true);
});

test('starts each test with an empty document', () => {
  expect(screen.queryByRole('button')).not.toBeInTheDocument();
});
