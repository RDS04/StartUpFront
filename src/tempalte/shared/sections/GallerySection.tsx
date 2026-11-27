import React from 'react';
import { useThemedTemplateData } from '../context';
import { SectionFloral } from '../components/FloralDecor';

interface GallerySectionProps {
  onSelectPhoto: (src: string) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ onSelectPhoto }) => {
  const { data } = useThemedTemplateData();

  return (
    <section className="relative overflow-hidden p-[34px_24px] text-center">
      <SectionFloral variant="default" />
      <div className="relative z-[1]">
      <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)]">Galeri Momen</p>
      <h2 className="font-serif-themed text-[1.7rem] mt-2 mb-0 font-bold">Potret Bahagia</h2>
      <div className="rule" />
      <p className="text-[var(--isoft)] text-[0.86rem] mt-0 mb-4">Klik foto untuk memperbesar (lightbox)</p>
      <div className="gallery grid grid-cols-3 gap-[9px] max-w-[640px] mx-auto">
        {data.gallery.map((tile, idx) => (
          <figure
            key={idx}
            className={tile.wide ? 'wide' : ''}
            onClick={() => onSelectPhoto(tile.src)}
          >
            <img
              src={tile.src}
              alt={`Foto galeri ${tile.cap}`}
              style={{ objectPosition: tile.pos }}
            />
            <figcaption>{tile.cap}</figcaption>
          </figure>
        ))}
      </div>
      </div>
    </section>
  );
};
