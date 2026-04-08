import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Toast, ToastContainer } from './Toast';

describe('Toast', () => {
  const defaultProps = {
    type: 'success' as const,
    message: 'Test message',
    onDismiss: vi.fn(),
  };

  it('renders toast with message', () => {
    render(<Toast {...defaultProps} />);
    expect(screen.getByText('Test message')).toBeInTheDocument();
  });

  it('renders title when provided', () => {
    render(<Toast {...defaultProps} title="Success!" />);
    expect(screen.getByText('Success!')).toBeInTheDocument();
  });

  it('calls onDismiss when close button is clicked', () => {
    const onDismiss = vi.fn();
    render(<Toast {...defaultProps} onDismiss={onDismiss} duration={0} />);

    fireEvent.click(screen.getByTestId('toast-close'));

    waitFor(() => {
      expect(onDismiss).toHaveBeenCalled();
    }, { timeout: 500 });
  });

  it('auto-dismisses after duration', async () => {
    const onDismiss = vi.fn();
    render(<Toast {...defaultProps} duration={100} onDismiss={onDismiss} />);

    await waitFor(
      () => {
        expect(onDismiss).toHaveBeenCalled();
      },
      { timeout: 500 }
    );
  });

  it('does not auto-dismiss when duration is 0', async () => {
    const onDismiss = vi.fn();
    render(<Toast {...defaultProps} duration={0} onDismiss={onDismiss} />);

    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(onDismiss).not.toHaveBeenCalled();
  });

  it('hides close button when showCloseButton is false', () => {
    render(<Toast {...defaultProps} showCloseButton={false} />);
    expect(screen.queryByTestId('toast-close')).not.toBeInTheDocument();
  });

  it('applies correct type class', () => {
    const { rerender } = render(<Toast {...defaultProps} type="success" />);
    expect(screen.getByTestId('toast')).toHaveClass('toast--success');

    rerender(<Toast {...defaultProps} type="error" />);
    expect(screen.getByTestId('toast')).toHaveClass('toast--error');

    rerender(<Toast {...defaultProps} type="warning" />);
    expect(screen.getByTestId('toast')).toHaveClass('toast--warning');

    rerender(<Toast {...defaultProps} type="info" />);
    expect(screen.getByTestId('toast')).toHaveClass('toast--info');
  });

  it('has correct ARIA attributes', () => {
    render(<Toast {...defaultProps} />);
    const toast = screen.getByTestId('toast');

    expect(toast).toHaveAttribute('role', 'alert');
    expect(toast).toHaveAttribute('aria-live', 'polite');
  });
});

describe('ToastContainer', () => {
  it('renders children', () => {
    render(
      <ToastContainer>
        <Toast type="success" message="Test" />
      </ToastContainer>
    );

    expect(screen.getByText('Test')).toBeInTheDocument();
  });

  it('applies correct position class', () => {
    const { container, rerender } = render(
      <ToastContainer position="top-right">
        <div>Test</div>
      </ToastContainer>
    );

    expect(container.firstChild).toHaveClass('toast-container--top-right');

    rerender(
      <ToastContainer position="bottom-left">
        <div>Test</div>
      </ToastContainer>
    );

    expect(container.firstChild).toHaveClass('toast-container--bottom-left');
  });
});
