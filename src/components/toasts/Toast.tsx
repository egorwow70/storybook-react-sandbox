import React, { useEffect, useState } from 'react';
import './toast.css';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastProps {
  /** Type of toast */
  type: ToastType;
  /** Toast message */
  message: string;
  /** Optional title */
  title?: string;
  /** Duration in milliseconds (0 = no auto-dismiss) */
  duration?: number;
  /** Show close button */
  showCloseButton?: boolean;
  /** Callback when toast is dismissed */
  onDismiss?: () => void;
}

export const Toast = ({
  type,
  message,
  title,
  duration = 5000,
  showCloseButton = true,
  onDismiss,
}: ToastProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        handleDismiss();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration]);

  const handleDismiss = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      onDismiss?.();
    }, 300); // Match animation duration
  };

  if (!isVisible) return null;

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  };

  return (
    <div
      className={`toast toast--${type} ${isExiting ? 'toast--exiting' : ''}`}
      role="alert"
      aria-live="polite"
      data-testid="toast"
    >
      <div className="toast__icon">{icons[type]}</div>
      <div className="toast__content">
        {title && <div className="toast__title">{title}</div>}
        <div className="toast__message">{message}</div>
      </div>
      {showCloseButton && (
        <button
          className="toast__close"
          onClick={handleDismiss}
          aria-label="Dismiss notification"
          data-testid="toast-close"
        >
          ×
        </button>
      )}
    </div>
  );
};

// Toast container component for managing multiple toasts
export interface ToastContainerProps {
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center' | 'bottom-center';
  children: React.ReactNode;
}

export const ToastContainer = ({
  position = 'top-right',
  children
}: ToastContainerProps) => {
  return (
    <div className={`toast-container toast-container--${position}`}>
      {children}
    </div>
  );
};
