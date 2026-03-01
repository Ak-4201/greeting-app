import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('Greeting App', () => {
  beforeEach(() => {
    vi.spyOn(Math, 'random').mockReturnValue(0); // confetti when random is 0
  });

  it('displays the label "Enter Your Name"', () => {
    render(<App />);
    expect(screen.getByText('Enter Your Name')).toBeInTheDocument();
  });

  it('has a text input with placeholder "Type your name here"', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Type your name here');
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('type', 'text');
  });

  it('has a button labeled "Greet"', () => {
    render(<App />);
    const button = screen.getByRole('button', { name: /greet/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('Greet');
  });

  it('displays "Hello " plus the entered name below the button when Greet is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);
    const input = screen.getByPlaceholderText('Type your name here');
    const button = screen.getByRole('button', { name: /greet/i });

    await user.type(input, 'Alice');
    await user.click(button);

    const message = screen.getByTestId('greeting-message');
    expect(message).toHaveTextContent('Hello Alice');
  });

  it('displays "Hello" when input is empty and Greet is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);
    const button = screen.getByRole('button', { name: /greet/i });
    await user.click(button);
    const message = screen.getByTestId('greeting-message');
    expect(message).toHaveTextContent('Hello');
  });

  it('trims whitespace from name and displays "Hello Name"', async () => {
    const user = userEvent.setup();
    render(<App />);
    const input = screen.getByPlaceholderText('Type your name here');
    await user.type(input, '  Bob  ');
    await user.click(screen.getByRole('button', { name: /greet/i }));
    expect(screen.getByTestId('greeting-message')).toHaveTextContent('Hello Bob');
  });

  it('triggers an animation when Greet is clicked', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.95); // burst (no canvas)
    const user = userEvent.setup();
    render(<App />);
    const button = screen.getByRole('button', { name: /greet/i });
    await user.click(button);
    await waitFor(() => {
      const animationLayer = document.querySelector('.animation-layer');
      expect(animationLayer).toBeInTheDocument();
      const hasCanvas = animationLayer?.querySelector('canvas');
      const hasGlowingBurst = animationLayer?.querySelector('.glowing-burst');
      expect(hasCanvas || hasGlowingBurst).toBeTruthy();
    });
  });

  it('shows only one animation at a time (no overlap)', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.95); // burst
    const user = userEvent.setup();
    render(<App />);
    const button = screen.getByRole('button', { name: /greet/i });
    await user.click(button);
    await waitFor(() => {
      const layer = document.querySelector('.animation-layer');
      const canvases = layer?.querySelectorAll('canvas') ?? [];
      const bursts = layer?.querySelectorAll('.glowing-burst') ?? [];
      const totalAnimationContainers = canvases.length + bursts.length;
      expect(totalAnimationContainers).toBeLessThanOrEqual(1);
    });
  });

  it('updates greeting when name changes and Greet is clicked again', async () => {
    const user = userEvent.setup();
    render(<App />);
    const input = screen.getByPlaceholderText('Type your name here');
    const button = screen.getByRole('button', { name: /greet/i });

    await user.type(input, 'First');
    await user.click(button);
    expect(screen.getByTestId('greeting-message')).toHaveTextContent('Hello First');

    await user.clear(input);
    await user.type(input, 'Second');
    await user.click(button);
    expect(screen.getByTestId('greeting-message')).toHaveTextContent('Hello Second');
  });
});
