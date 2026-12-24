import React from 'react';

interface NavbarProps {
  activeMood: 'tired' | 'healthy' | 'celebratory';
  setActiveMood: (mood: 'tired' | 'healthy' | 'celebratory') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeMood, setActiveMood }) => {
  const getMoodColor = () => {
    switch (activeMood) {
      case 'healthy':
        return 'text-[#4E9F6E] border-[#4E9F6E]/40 hover:border-[#4E9F6E]';
      case 'celebratory':
        return 'text-[#E8432E] border-[#E8432E]/40 hover:border-[#E8432E]';
      case 'tired':
      default:
        return 'text-[#E3A63E] border-[#E3A63E]/40 hover:border-[#E3A63E]';
    }
  };

  const cycleMood = () => {
    if (activeMood === 'tired') setActiveMood('healthy');
    else if (activeMood === 'healthy') setActiveMood('celebratory');
    else setActiveMood('tired');
  };

  return (
    <header className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      {/* Floating Glass Nav Pill */}
      <nav
        aria-label="Primary"
        className="glass-nav-pill pointer-events-auto rounded-full px-6 py-3 flex items-center justify-between gap-8 md:gap-12 max-w-4xl w-full transition-all duration-300 shadow-2xl"
      >
        {/* Brand Mark */}
        <a href="#hero" aria-label="Foodooo home" className="flex items-center gap-2 group">
          <span className="font-display font-bold text-xl tracking-tight text-[#F3ECE2]">
            FOOD<em className="text-[#E3A63E]">OOO</em>
          </span>
        </a>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-8 text-xs tracking-widest uppercase font-medium text-[#F3ECE2]/70">
          <a href="#mood-rail" className="hover:text-[#F3ECE2] transition-colors">
            Mood Rail
          </a>
          <a href="#ai-search" className="hover:text-[#F3ECE2] transition-colors">
            Intelligence
          </a>
          <a href="#live-tracking" className="hover:text-[#F3ECE2] transition-colors">
            Telemetry
          </a>
          <a href="#roadmap" className="hover:text-[#F3ECE2] transition-colors">
            Roadmap
          </a>
        </div>

        {/* Active Ember Pill */}
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-[10px] uppercase tracking-widest text-[#F3ECE2]/50">
            Ember State:
          </span>
          <button
            type="button"
            onClick={cycleMood}
            title="Click to cycle mood state"
            aria-label={`Current ember state: ${activeMood}. Activate to cycle mood.`}
            className={`px-3 py-1 rounded-full text-[11px] font-mono tracking-wider uppercase border bg-[#0B0908]/80 ${getMoodColor()} transition-all duration-300 flex items-center gap-1.5 cursor-pointer`}
          >
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-current animate-ping opacity-75" />
            {activeMood}
          </button>
        </div>
      </nav>
    </header>
  );
};

