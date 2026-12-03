import { useEffect } from 'react';
import MaterialIcon from '../common/MaterialIcon';

export default function LegalModal({ activeLegal, onClose }) {
  useEffect(() => {
    if (!activeLegal) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLegal, onClose]);

  if (!activeLegal) return null;

  return (
    <div
      id="legal-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 bg-navy/70 flex items-center justify-center p-gutter-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-lg rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-xl p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md pb-gutter-sm border-b border-light-surface-variant">
          <h3 id="legal-modal-title" className="font-headline text-title-lg text-navy">
            {activeLegal.title}
          </h3>
          <button
            id="legal-modal-close"
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            className="w-9 h-9 rounded border border-light-outline-variant flex items-center justify-center text-navy hover:bg-light-surface-container"
          >
            <MaterialIcon name="close" className="text-[20px]" />
          </button>
        </div>
        <p id="legal-modal-body" className="font-body text-body-md text-light-on-surface-variant">
          {activeLegal.body}
        </p>
      </div>
    </div>
  );
}
