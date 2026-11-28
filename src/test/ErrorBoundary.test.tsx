import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ErrorBoundary } from '../components/common/ErrorBoundary';

const BombComponent: React.FC<{ shouldThrow?: boolean }> = ({ shouldThrow = true }) => {
  if (shouldThrow) {
    throw new Error('Explosive simulated render fault');
  }
  return <div>Safe child content rendered cleanly</div>;
};

describe('ErrorBoundary - Application Resilience', () => {
  it('renders children safely when no runtime error occurs', () => {
    render(
      <ErrorBoundary>
        <BombComponent shouldThrow={false} />
      </ErrorBoundary>
    );

    expect(screen.getByText('Safe child content rendered cleanly')).toBeInTheDocument();
  });

  it('catches runtime exceptions and displays accessible alert UI', () => {
    // Suppress console.error in test output for intentional throw
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <ErrorBoundary>
        <BombComponent shouldThrow={true} />
      </ErrorBoundary>
    );

    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Interface State Interrupted')).toBeInTheDocument();
    expect(screen.getByText(/Explosive simulated render fault/)).toBeInTheDocument();
    expect(screen.getByText('Recover View')).toBeInTheDocument();
    expect(screen.getByText('Reload Application')).toBeInTheDocument();

    consoleSpy.mockRestore();
  });

  it('allows state recovery when user clicks Recover View', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const { rerender } = render(
      <ErrorBoundary>
        <BombComponent shouldThrow={true} />
      </ErrorBoundary>
    );

    expect(screen.getByText('Interface State Interrupted')).toBeInTheDocument();

    // Fix the child so rerender wouldn't throw
    rerender(
      <ErrorBoundary>
        <BombComponent shouldThrow={false} />
      </ErrorBoundary>
    );

    fireEvent.click(screen.getByText('Recover View'));
    expect(screen.getByText('Safe child content rendered cleanly')).toBeInTheDocument();

    consoleSpy.mockRestore();
  });
});
