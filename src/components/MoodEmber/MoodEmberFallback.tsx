import React from 'react';

interface MoodEmberFallbackProps {
  mood: 'tired' | 'healthy' | 'celebratory';
}

export const MoodEmberFallback: React.FC<MoodEmberFallbackProps> = ({ mood }) => {
  const getGradientColors = () => {
    switch (mood) {
      case 'healthy':
        return {
          c1: 'rgba(46, 139, 87, 0.85)',
          c2: 'rgba(227, 166, 62, 0.75)',
          c3: 'rgba(78, 159, 110, 0.6)',
        };
      case 'celebratory':
        return {
          c1: 'rgba(232, 67, 46, 0.9)',
          c2: 'rgba(245, 192, 69, 0.8)',
          c3: 'rgba(227, 80, 40, 0.7)',
        };
      case 'tired':
      default:
        return {
          c1: 'rgba(217, 83, 56, 0.85)',
          c2: 'rgba(227, 166, 62, 0.75)',
          c3: 'rgba(160, 60, 40, 0.6)',
        };
    }
  };

  const colors = getGradientColors();

  return (
    <div className="relative w-full h-full min-h-[320px] flex items-center justify-center pointer-events-none select-none">
      {/* SVG Goo Filter */}
      <svg className="hidden">
        <defs>
          <filter id="goo-ember">
            <feGaussianBlur in="SourceGraphic" stdDeviation="40" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -7"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
        </defs>
      </svg>

      {/* Container with SVG filter applied */}
      <div
        className="relative w-72 h-72 sm:w-96 sm:h-96"
        style={{ filter: 'url(#goo-ember)' }}
      >
        {/* Blob 1 */}
        <div
          className="absolute inset-0 rounded-full blur-[60px] animate-blob-1 transition-colors duration-1000 ease-out"
          style={{
            background: `radial-gradient(circle, ${colors.c1} 0%, transparent 70%)`,
          }}
        />

        {/* Blob 2 */}
        <div
          className="absolute inset-4 rounded-full blur-[80px] animate-blob-2 transition-colors duration-1000 ease-out"
          style={{
            background: `radial-gradient(circle, ${colors.c2} 0%, transparent 75%)`,
          }}
        />

        {/* Blob 3 (Core) */}
        <div
          className="absolute inset-12 rounded-full blur-[40px] animate-pulse transition-colors duration-1000 ease-out"
          style={{
            background: `radial-gradient(circle, ${colors.c3} 0%, transparent 60%)`,
          }}
        />
      </div>

      {/* Atmospheric Ambient Glow behind */}
      <div
        className="absolute w-[450px] h-[450px] rounded-full opacity-35 blur-[110px] pointer-events-none transition-colors duration-1000 ease-out"
        style={{
          background: `radial-gradient(circle, ${colors.c1} 0%, transparent 70%)`,
        }}
      />
    </div>
  );
};
