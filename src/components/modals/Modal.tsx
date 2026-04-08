import React, { useEffect } from 'react';
import './modal.css';

export interface ModalProps {
  /** Is the modal open? */
  isOpen: boolean;
  /** Title of the modal */
  title: string;
  /** Content to display in the modal */
  children: React.ReactNode;
  /** Callback when modal should close */
  onClose: () => void;
  /** Show close button */
  showCloseButton?: boolean;
  /** Modal size */
  size?: 'small' | 'medium' | 'large';
  /** Footer content */
  footer?: React.ReactNode;
}

export const Modal = ({
  isOpen,
  title,
  children,
  onClose,
  showCloseButton = true,
  size = 'medium',
  footer,
}: ModalProps) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} data-testid="modal-overlay">
      <div
        className={`modal modal--${size}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        data-testid="modal"
      >
        <div className="modal__header">
          <h2 id="modal-title" className="modal__title">
            {title}
          </h2>
          {showCloseButton && (
            <button
              className="modal__close"
              onClick={onClose}
              aria-label="Close modal"
              data-testid="modal-close"
            >
              ×
            </button>
          )}
        </div>
        <div className="modal__content">{children}</div>
        {footer && <div className="modal__footer">{footer}</div>}
      </div>
    </div>
  );
};
