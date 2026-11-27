import React, { useMemo } from 'react';
import { useWisudaThemedData } from '../context';

export const Particles: React.FC = () => {
  const { data } = useWisudaThemedData();

  const items = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => {
      const size = data.particle === 'confetti' ? 6 + ((i * 7) % 6) : 5 + ((i * 5) % 8);
      return {
        id: i,
        width: size,
        height: data.particle === 'confetti' ? size * 0.55 : size,
        left: `${(i * 7.1 + 3) % 95}%`,
        color: data.particleColors[i % data.particleColors.length],
        duration: `${6 + ((i * 1.7) % 7)}s`,
        delay: `${(i * 0.8) % 8}s`,
      };
    });
  }, [data.particle, data.particleColors]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {items.map((p) => (
        <i
          key={p.id}
          className={`w-particle ${data.particle}`}
          style={{
            width: `${p.width}px`,
            height: `${p.height}px`,
            left: p.left,
            background: p.color,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
};
