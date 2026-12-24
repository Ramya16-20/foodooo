import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DISHES } from '../data/dishes';
import type { Dish } from '../data/dishes';
import { ChevronRight, X } from 'lucide-react';

interface MoodRailSectionProps {
  activeMood: 'tired' | 'healthy' | 'celebratory';
  setActiveMood: (mood: 'tired' | 'healthy' | 'celebratory') => void;
}

export const MoodRailSection: React.FC<MoodRailSectionProps> = ({
  activeMood,
  setActiveMood,
}) => {
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);

  const filteredDishes = DISHES.filter((d) => d.mood === activeMood);

  useEffect(() => {
    if (!selectedDish) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedDish(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedDish]);

  return (
    <section
      id="mood-rail"
      className="relative py-28 px-6 md:px-16 lg:px-24 bg-[#0B0908] border-t border-[#F3ECE2]/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Index Header */}
        <div className="reveal flex items-center gap-3 mb-4">
          <span className="text-[11px] font-mono tracking-widest text-[#E3A63E] uppercase">
            02 / THE MOOD RAIL
          </span>
          <span className="w-12 h-[1px] bg-[#E3A63E]/40" />
        </div>

        {/* Section Headline */}
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-normal text-[#F3ECE2] leading-[1.05] max-w-3xl">
            Curated for your <br />
            <em className="font-light italic text-[#E3A63E]">current</em> state of being.
          </h2>

          {/* Mood Filter Pills */}
          <div className="flex items-center gap-2 p-1.5 rounded-full border border-[#F3ECE2]/15 bg-[#0B0908] shrink-0">
            {(
              [
                { id: 'tired', label: 'Tired' },
                { id: 'healthy', label: 'Healthy' },
                { id: 'celebratory', label: 'Celebratory' },
              ] as const
            ).map((item) => {
              const isActive = activeMood === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveMood(item.id)}
                  aria-pressed={isActive}
                  className={`px-5 py-2.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300 ${
                    isActive
                      ? item.id === 'healthy'
                        ? 'bg-[#4E9F6E] text-[#0B0908] font-bold shadow-[0_0_20px_rgba(78,159,110,0.4)]'
                        : item.id === 'celebratory'
                        ? 'bg-[#E8432E] text-[#0B0908] font-bold shadow-[0_0_20px_rgba(232,67,46,0.4)]'
                        : 'bg-[#E3A63E] text-[#0B0908] font-bold shadow-[0_0_20px_rgba(227,166,62,0.4)]'
                      : 'text-[#F3ECE2]/60 hover:text-[#F3ECE2] hover:bg-[#F3ECE2]/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dish Cards Rail - Asymmetric Editorial Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMood}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
          >
            {filteredDishes.map((dish, idx) => (
              <div
                key={dish.id}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${dish.name}`}
                onClick={() => setSelectedDish(dish)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedDish(dish);
                  }
                }}
                className={`reveal group cursor-pointer relative bg-[#0B0908] border border-[#F3ECE2]/15 hover:border-[#E3A63E]/60 transition-all duration-500 rounded-none overflow-hidden p-6 sm:p-8 flex flex-col justify-between ${
                  idx === 0 ? 'md:col-span-2 lg:grid lg:grid-cols-12 lg:gap-8' : ''
                }`}
              >
                {/* Image Container */}
                <div
                  className={`relative overflow-hidden mb-6 ${
                    idx === 0 ? 'lg:col-span-7 lg:mb-0 h-64 sm:h-80 lg:h-full' : 'h-64'
                  }`}
                >
                  <img
                    src={dish.image}
                    alt={dish.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover filter brightness-90 contrast-110 group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0908] via-transparent to-transparent opacity-80" />

                  {/* Mood Tag Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-[#0B0908]/90 border border-[#F3ECE2]/20 text-[10px] font-mono tracking-widest uppercase text-[#E3A63E]">
                    {dish.mood} profile
                  </div>
                </div>

                {/* Content Container */}
                <div
                  className={`flex flex-col justify-between ${
                    idx === 0 ? 'lg:col-span-5' : ''
                  }`}
                >
                  <div>
                    {/* Tagline */}
                    <p className="text-xs font-mono text-[#E3A63E] uppercase tracking-widest mb-2">
                      {dish.tagline}
                    </p>

                    {/* Dish Name */}
                    <h3 className="font-display text-2xl sm:text-3xl text-[#F3ECE2] font-normal mb-4 group-hover:text-[#E3A63E] transition-colors duration-300">
                      {dish.name}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-[#F3ECE2]/60 font-light leading-relaxed mb-6">
                      {dish.description}
                    </p>
                  </div>

                  {/* Macro Telemetry Strip */}
                  <div className="pt-6 border-t border-[#F3ECE2]/10 flex items-center justify-between">
                    <div className="flex items-center gap-4 text-xs font-mono text-[#F3ECE2]/70">
                      <span>{dish.calories} CAL</span>
                      <span>·</span>
                      <span>P: {dish.macros.protein}</span>
                      <span>C: {dish.macros.carbs}</span>
                      <span>F: {dish.macros.fats}</span>
                    </div>

                    <div className="flex items-center gap-1 text-xs font-mono text-[#E3A63E] group-hover:translate-x-1 transition-transform duration-300">
                      <span>INSPECT</span>
                      <ChevronRight size={14} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dish Detail Telemetry Modal */}
      <AnimatePresence>
        {selectedDish && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dish-modal-title"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedDish(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0908]/90 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-2xl bg-[#0B0908] border border-[#E3A63E]/40 p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                type="button"
                autoFocus
                onClick={() => setSelectedDish(null)}
                className="absolute top-4 right-4 text-[#F3ECE2]/60 hover:text-[#F3ECE2] p-2"
                aria-label="Close dish telemetry modal"
              >
                <X aria-hidden="true" size={20} />
              </button>

              {/* Modal Dish Image Banner */}
              <div className="relative h-56 sm:h-72 -mx-6 sm:-mx-8 -mt-6 sm:-mt-8 mb-6 overflow-hidden border-b border-[#F3ECE2]/15">
                <img
                  src={selectedDish.image}
                  alt={selectedDish.name}
                  className="w-full h-full object-cover filter brightness-95"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0908] via-[#0B0908]/40 to-transparent" />
                <div className="absolute bottom-4 left-6 sm:left-8">
                  <div className="text-[10px] font-mono tracking-widest text-[#E3A63E] uppercase mb-1">
                    TELEMETRY_REPORT // {selectedDish.id.toUpperCase()}
                  </div>
                  <h3 id="dish-modal-title" className="font-display text-3xl sm:text-4xl text-[#F3ECE2]">
                    {selectedDish.name}
                  </h3>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#F3ECE2]/70 font-light mb-6 leading-relaxed">
                {selectedDish.description}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6 p-4 border border-[#F3ECE2]/10 bg-[#F3ECE2]/5 font-mono text-xs">
                <div>
                  <span className="text-[#F3ECE2]/40 block uppercase text-[10px]">
                    Estimated Caloric Load
                  </span>
                  <span className="text-lg text-[#F3ECE2] font-semibold">
                    {selectedDish.calories} kcal
                  </span>
                </div>
                <div>
                  <span className="text-[#F3ECE2]/40 block uppercase text-[10px]">
                    Kitchen Prep Time
                  </span>
                  <span className="text-lg text-[#E3A63E] font-semibold">
                    {selectedDish.prepTime}
                  </span>
                </div>
                <div>
                  <span className="text-[#F3ECE2]/40 block uppercase text-[10px]">
                    Protein Ratio
                  </span>
                  <span className="text-sm text-[#F3ECE2]">{selectedDish.macros.protein}</span>
                </div>
                <div>
                  <span className="text-[#F3ECE2]/40 block uppercase text-[10px]">
                    Carb & Fat Split
                  </span>
                  <span className="text-sm text-[#F3ECE2]">
                    {selectedDish.macros.carbs} / {selectedDish.macros.fats}
                  </span>
                </div>
              </div>

              <div className="p-4 border-l-2 border-[#E3A63E] bg-[#E3A63E]/5 mb-6">
                <span className="text-[10px] font-mono uppercase text-[#E3A63E] block mb-1">
                  Neuro-Metabolic Target:
                </span>
                <p className="text-xs text-[#F3ECE2]/80 font-mono">
                  {selectedDish.moodProfile}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#live-tracking"
                  onClick={() => setSelectedDish(null)}
                  className="flex-1 py-3.5 bg-[#E3A63E] text-[#0B0908] font-mono text-xs font-bold tracking-widest uppercase hover:bg-[#E8432E] hover:text-[#F3ECE2] transition-colors duration-300 text-center"
                >
                  Dispatch to Thermal Vault
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedDish(null)}
                  className="px-6 py-3.5 border border-[#F3ECE2]/20 text-[#F3ECE2]/70 font-mono text-xs tracking-widest uppercase hover:text-[#F3ECE2] hover:border-[#F3ECE2]/50 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
