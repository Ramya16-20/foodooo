import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative pt-24 pb-12 px-6 md:px-16 lg:px-24 bg-[#0B0908] border-t border-[#F3ECE2]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col justify-between">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          <div className="md:col-span-6">
            <span className="text-[11px] font-mono text-[#E3A63E] uppercase tracking-widest block mb-4">
              FOODOOO INC. // CINEMATIC MOOD CURATION
            </span>
            <p className="text-sm text-[#F3ECE2]/55 font-light leading-relaxed max-w-md">
              Designed as a cinematic one-page scroll experience. Powered by GLSL simplex noise shaders, natural prompt parsing, and thermal culinary telemetry.
            </p>
          </div>

          <div className="md:col-span-3 font-mono text-xs text-[#F3ECE2]/60 space-y-3">
            <div className="text-[#F3ECE2] font-bold uppercase text-[10px] tracking-widest mb-4">
              Architecture
            </div>
            <div>Module A — Simplex Mood Ember</div>
            <div>Module B — Editorial Chassis</div>
            <div>Tailwind CSS Layout Utility</div>
            <div>Three.js + Custom Shaders</div>
          </div>

          <div className="md:col-span-3 font-mono text-xs text-[#F3ECE2]/60 space-y-3">
            <div className="text-[#F3ECE2] font-bold uppercase text-[10px] tracking-widest mb-4">
              Accessibility
            </div>
            <div>Stage: #0B0908</div>
            <div>Focus: 2px solid #E3A63E</div>
            <div>Prefers-Reduced-Motion Fallback</div>
          </div>
        </div>

        {/* Massive Fraunces Brand Typography */}
        <div className="select-none py-8 border-t border-[#F3ECE2]/10">
          <h2 className="font-display text-[15vw] leading-none text-[#F3ECE2]/10 hover:text-[#F3ECE2]/20 transition-colors duration-700 font-bold tracking-tighter text-center">
            FOOD<em className="text-[#E3A63E]">OOO</em>
          </h2>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-[#F3ECE2]/40 gap-4">
          <div>© 2026 FOODOOO MARKETING INC. ALL RIGHTS RESERVED.</div>
          <div>STAGE COLOR #0B0908 · NO PURE BLACK</div>
        </div>
      </div>
    </footer>
  );
};
