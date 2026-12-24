import React from 'react';

export const RoadmapSection: React.FC = () => {
  const phases = [
    {
      phase: 'PHASE 01',
      status: 'SURFACED IN LIVE MVP',
      badge: 'LIVE NOW',
      title: 'Mood Discovery & Telemetry Relay',
      desc: 'Ambient Three.js Mood Ember visualization, zero-friction natural language search, and live thermal telemetry milestone tracking.',
      details: ['Mood Ember 3D Visual', 'Natural Prompt Parser', 'Milestone Telemetry'],
    },
    {
      phase: 'PHASE 02',
      status: 'IN DEVELOPMENT // Q3 2026',
      badge: 'NEXT RELEASE',
      title: 'Multi-Restaurant Single Carting & Split Micro-Settlements',
      desc: 'Order appetizers from Izakaya A, mains from Wagyu House B, and dessert from Bakery C in a single unified checkout with dynamic split-bill smart contracts.',
      details: ['Multi-Merchant Single Cart', 'Web3 & Card Split Payments', 'Synchronized Courier Dispatch'],
    },
    {
      phase: 'PHASE 03',
      status: 'RESEARCH & ARCHITECTURE // Q1 2027',
      badge: 'VISION 2027',
      title: 'Vision AI Plate Recognition & Metabolic Wearable Sync',
      desc: 'Scan your plate with device camera for real-time macronutrient breakdown, synced automatically with Apple Health / Oura Ring biometric fatigue metrics.',
      details: ['Vision AI Macro Classifier', 'Oura / Apple Health API Sync', 'Merchant Mood Predictive Batching'],
    },
  ];

  return (
    <section
      id="roadmap"
      className="relative py-28 px-6 md:px-16 lg:px-24 bg-[#0B0908] border-t border-[#F3ECE2]/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Index Header */}
        <div className="reveal flex items-center gap-3 mb-4">
          <span className="text-[11px] font-mono tracking-widest text-[#E3A63E] uppercase">
            05 / FUTURE ARCHITECTURE
          </span>
          <span className="w-12 h-[1px] bg-[#E3A63E]/40" />
        </div>

        {/* Section Headline */}
        <div className="reveal max-w-4xl mb-16">
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-normal text-[#F3ECE2] leading-[1.05] mb-6">
            The roadmap to <br />
            <em className="font-light italic text-[#E3A63E]">autonomous</em> dining.
          </h2>
          <p className="text-base text-[#F3ECE2]/55 font-light max-w-xl">
            Surfacing Phase 1 today. Here is how Foodooo scales from mood-aware curation to full metabolic sync and multi-merchant culinary logistics.
          </p>
        </div>

        {/* Editorial Asymmetric Roadmap Grid */}
        <div className="space-y-8">
          {phases.map((p, idx) => (
            <div
              key={idx}
              className={`reveal p-8 sm:p-10 border transition-colors duration-500 bg-[#0B0908] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start ${
                idx === 0
                  ? 'border-[#E3A63E] bg-[#E3A63E]/5'
                  : 'border-[#F3ECE2]/15 hover:border-[#F3ECE2]/30'
              }`}
            >
              {/* Left Column: Phase badge */}
              <div className="lg:col-span-4 flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-mono text-[#E3A63E] font-bold">
                      {p.phase}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 border ${
                        idx === 0
                          ? 'border-[#E3A63E] text-[#E3A63E] bg-[#E3A63E]/10'
                          : 'border-[#F3ECE2]/20 text-[#F3ECE2]/50'
                      }`}
                    >
                      {p.badge}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-[#F3ECE2]/40 block uppercase tracking-widest">
                    {p.status}
                  </span>
                </div>
              </div>

              {/* Right Column: Title & Description */}
              <div className="lg:col-span-8">
                <h3 className="font-display text-2xl sm:text-3xl text-[#F3ECE2] mb-3">
                  {p.title}
                </h3>
                <p className="text-sm text-[#F3ECE2]/60 font-light leading-relaxed mb-6">
                  {p.desc}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  {p.details.map((d, dIdx) => (
                    <span
                      key={dIdx}
                      className="text-[11px] font-mono text-[#F3ECE2]/70 bg-[#F3ECE2]/5 px-3 py-1 border border-[#F3ECE2]/10"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
