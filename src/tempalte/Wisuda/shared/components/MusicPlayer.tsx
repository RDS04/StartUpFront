import React from 'react';
import { Music } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  isEmbedded?: boolean;
  onToggle: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ isPlaying, isEmbedded = false, onToggle }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isPlaying ? 'Matikan musik latar' : 'Putar musik latar'}
      title={isPlaying ? 'Matikan musik' : 'Putar musik'}
      className={`${
        isEmbedded ? 'sticky ml-auto mr-3 bottom-3' : 'fixed right-4 bottom-4'
      } z-40 w-[50px] h-[50px] rounded-full border border-[var(--wline)] bg-[var(--wsurface)] text-[var(--waccent)] shadow-[0_12px_28px_rgba(0,0,0,0.3)] flex items-center justify-center cursor-pointer transition-transform hover:scale-105`}
    >
      <Music className={`w-5 h-5 ${isPlaying ? 'w-music-spin' : ''}`} />
    </button>
  );
};
