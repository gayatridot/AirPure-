import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Modal } from '../components/common/Modal';

describe('Modal - Accessible Dialog Component', () => {
  it('does not render into DOM when isOpen is false', () => {
    render(
      <Modal isOpen={false} onClose={vi.fn()} title="Hidden Modal">
        <p>Modal content</p>
      </Modal>
    );

    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('renders with accessible role, title and description when open', () => {
    render(
      <Modal 
        isOpen={true} 
        onClose={vi.fn()} 
        title="Test Air Modal" 
        subtitle="Test Air Subtitle"
      >
        <button type="button">Action A</button>
        <button type="button">Action B</button>
      </Modal>
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAttribute('aria-labelledby', 'modal-title');
    expect(dialog).toHaveAttribute('aria-describedby', 'modal-subtitle');
    expect(screen.getByText('Test Air Modal')).toBeInTheDocument();
    expect(screen.getByText('Test Air Subtitle')).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const handleClose = vi.fn();
    render(
      <Modal isOpen={true} onClose={handleClose} title="Closeable Modal">
        <p>Body</p>
      </Modal>
    );

    fireEvent.click(screen.getByLabelText('Close dialog'));
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when Escape key is pressed', () => {
    const handleClose = vi.fn();
    render(
      <Modal isOpen={true} onClose={handleClose} title="Escape Modal">
        <p>Body</p>
      </Modal>
    );

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('traps Tab focus to cycle within the dialog controls', () => {
    render(
      <Modal isOpen={true} onClose={vi.fn()} title="Tab Trap Modal">
        <input type="text" placeholder="First Input" />
        <button type="button">Last Button</button>
      </Modal>
    );

    const closeBtn = screen.getByLabelText('Close dialog');
    const lastBtn = screen.getByText('Last Button');

    // Focus last button and press Tab -> should wrap to closeBtn (first focusable)
    lastBtn.focus();
    expect(document.activeElement).toBe(lastBtn);

    fireEvent.keyDown(window, { key: 'Tab' });
    expect(document.activeElement).toBe(closeBtn);

    // Focus first element (closeBtn) and press Shift+Tab -> should wrap to last element
    closeBtn.focus();
    fireEvent.keyDown(window, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(lastBtn);
  });
});
