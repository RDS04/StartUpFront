import React from 'react';

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ isPlaying, onToggle }) => {
  return (
    <div className="sticky bottom-3.5 h-0 z-20">
      <button
        type="button"
        onClick={onToggle}
        aria-label="Putar atau hentikan musik undangan"
        title="Musik — SageGarden"
        className={`music-btn absolute right-4 bottom-4 z-20 w-[54px] h-[54px] rounded-full border border-[var(--iline)] bg-[var(--isurface)] text-[var(--ideep)] text-[1.25rem] cursor-pointer shadow-[0_12px_28px_rgba(0,0,0,0.22)] flex items-center justify-center ${
          isPlaying ? 'playing' : ''
        }`}
      >
        {isPlaying ? '⏸️' : '🎵'}
      </button>
    </div>
  );
};
