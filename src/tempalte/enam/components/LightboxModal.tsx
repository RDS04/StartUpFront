import React, { useEffect } from 'react';

interface LightboxModalProps {
  src: string | null;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({ src, onClose }) => {
  useEffect(() => {
    if (!src) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [src, onClose]);

  if (!src) return null;

  return (
    <div
      className="fixed inset-0 z-[90] bg-[rgba(10,12,8,0.88)] flex items-center justify-center p-5"
      onClick={onClose}
      role="dialog"
      aria-label="Foto diperbesar"
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 w-12 h-12 rounded-full border-0 bg-white/[0.14] text-white text-[1.3rem] cursor-pointer"
        aria-label="Tutup foto"
      >
        ✕
      </button>
      <img
        src={src}
        alt="Pratinjau galeri"
        className="max-h-[82vh] max-w-[min(92vw,560px)] rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
};
