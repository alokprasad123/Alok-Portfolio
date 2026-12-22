import { type ReactNode, useEffect } from 'react';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  variant?: 'standard' | 'drawer';
  maxWidthClass?: string;
  children: ReactNode;
}

export function ModalShell({
  open,
  onClose,
  labelledBy,
  variant = 'standard',
  maxWidthClass = 'max-w-2xl',
  children,
}: ModalShellProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  if (variant === 'drawer') {
    return (
      <div
        className="fixed inset-0 z-50 flex justify-end"
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
      >
        <div
          className="fixed inset-0 bg-[var(--color-surface-backdrop)] backdrop-blur-sm transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
        <div
          className={`relative z-10 w-full max-w-xs min-h-screen bg-surface-container text-on-surface border-l border-outline-variant p-6 flex flex-col overflow-y-auto`}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
    >
      <div
        className="fixed inset-0 bg-[var(--color-surface-backdrop)] backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className={`relative z-10 w-full ${maxWidthClass} max-h-[90vh] flex flex-col overflow-hidden rounded-xl bg-surface-container text-on-surface border border-outline-variant`}
      >
        {children}
      </div>
    </div>
  );
}
