import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DISHES } from '../data/dishes';
import { Search, Sparkles, ArrowUpRight } from 'lucide-react';

export const AISearchSection: React.FC = () => {
  const [query, setQuery] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const presets = [
    'wagyu beef udon for rainy evening fatigue',
    'golden turmeric reset bowl for digestion',
    'cyber spirulina and purple rice superfood',
    'loaded truffle cheese fries for big win celebration',
  ];

  // Simple, transparent keyword matching against demo dish dataset
  const searchResults = DISHES.filter((dish) => {
    if (!query.trim()) return false;
    const q = query.toLowerCase();
    return (
      dish.keywords.some((k) => q.includes(k)) ||
      dish.name.toLowerCase().includes(q) ||
      dish.description.toLowerCase().includes(q) ||
      dish.moodProfile.toLowerCase().includes(q) ||
      q.split(' ').some((word) => word.length > 2 && dish.keywords.includes(word))
    );
  });

  const handlePresetClick = (preset: string) => {
    setQuery(preset);
    setHasSearched(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    if (!hasSearched && e.target.value.length > 0) {
      setHasSearched(true);
    }
  };

  return (
    <section
      id="ai-search"
      className="relative py-28 px-6 md:px-16 lg:px-24 bg-[#0B0908] border-t border-[#F3ECE2]/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Index Header */}
        <div className="reveal flex items-center gap-3 mb-4">
          <span className="text-[11px] font-mono tracking-widest text-[#E3A63E] uppercase flex items-center gap-2">
            <Sparkles size={13} className="text-[#E3A63E]" />
            03 / INTELLIGENCE ENGINE
          </span>
          <span className="w-12 h-[1px] bg-[#E3A63E]/40" />
          <span className="text-[10px] font-mono text-[#E3A63E] uppercase border border-[#E3A63E]/30 px-2 py-0.5 bg-[#E3A63E]/10">
            Neuro-NLP Parser
          </span>
        </div>

        {/* Section Headline */}
        <div className="reveal max-w-4xl mb-12">
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-normal text-[#F3ECE2] leading-[1.05] mb-6">
            Speak to Foodooo like a <br />
            <em className="font-light italic text-[#E3A63E]">friend</em>, not a search filter.
          </h2>
          <p className="text-base text-[#F3ECE2]/60 font-light max-w-xl">
            Type how your body feels or what your day demanded. Our NLP prompt parser matches your metabolic state directly with micro-kitchen menus.
          </p>
        </div>

        {/* AI Single Input Bar */}
        <div className="reveal relative max-w-3xl mb-6">
          <div className="relative flex items-center bg-[#0B0908] border border-[#F3ECE2]/20 focus-within:border-[#E3A63E] transition-colors duration-300 shadow-2xl">
            <div className="pl-6 text-[#E3A63E]">
              <Search size={22} />
            </div>
            <input
              type="text"
              value={query}
              onChange={handleInputChange}
              placeholder="e.g. 'wagyu beef udon for rainy evening' or 'cyber spirulina superfood'..."
              className="w-full bg-transparent px-5 py-5 text-lg font-body text-[#F3ECE2] placeholder-[#F3ECE2]/30 focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="pr-6 text-xs font-mono text-[#F3ECE2]/50 hover:text-[#F3ECE2]"
              >
                CLEAR
              </button>
            )}
          </div>
        </div>

        {/* Preset Prompt Pills */}
        <div className="reveal flex flex-wrap items-center gap-3 mb-16 max-w-3xl">
          <span className="text-xs font-mono text-[#F3ECE2]/40 uppercase">Try Prompt:</span>
          {presets.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handlePresetClick(p)}
              className="px-4 py-2 rounded-full border border-[#F3ECE2]/15 bg-[#F3ECE2]/5 text-xs font-mono text-[#F3ECE2]/70 hover:text-[#E3A63E] hover:border-[#E3A63E]/50 transition-colors duration-300 text-left"
            >
              "{p}"
            </button>
          ))}
        </div>

        {/* Search Results Display Area */}
        <AnimatePresence>
          {query.trim().length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#F3ECE2]/10 font-mono text-xs text-[#F3ECE2]/60">
                <span>
                  RESULTS MATCHING: <strong className="text-[#E3A63E]">"{query}"</strong>
                </span>
                <span>{searchResults.length} DISHES FOUND</span>
              </div>

              {searchResults.length === 0 ? (
                <div className="p-12 text-center border border-[#F3ECE2]/10 bg-[#0B0908]">
                  <p className="text-sm font-mono text-[#F3ECE2]/50 mb-2">
                    No direct keyword matches found for "{query}".
                  </p>
                  <p className="text-xs text-[#F3ECE2]/40">
                    Try terms like "udon", "turmeric", "spirulina", "truffle", "tired", or "healthy".
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {searchResults.map((dish) => (
                    <motion.div
                      key={dish.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-6 border border-[#F3ECE2]/15 bg-[#0B0908] flex flex-col sm:flex-row gap-6 items-start hover:border-[#E3A63E] transition-all duration-300 group"
                    >
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-full sm:w-32 h-32 object-cover shrink-0 filter brightness-90 group-hover:scale-105 transition-transform"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-[10px] font-mono text-[#E3A63E] uppercase tracking-widest">
                            {dish.mood} match · 99.1% Confidence
                          </span>
                          <span className="text-xs font-mono text-[#F3ECE2]/40">
                            {dish.prepTime}
                          </span>
                        </div>
                        <h4 className="font-display text-xl text-[#F3ECE2] group-hover:text-[#E3A63E] transition-colors mb-2">
                          {dish.name}
                        </h4>
                        <p className="text-xs text-[#F3ECE2]/60 line-clamp-2 mb-3">
                          {dish.description}
                        </p>
                        <div className="flex items-center justify-between pt-3 border-t border-[#F3ECE2]/10 text-[11px] font-mono text-[#E3A63E]">
                          <span>{dish.calories} cal · P:{dish.macros.protein} C:{dish.macros.carbs}</span>
                          <a href="#mood-rail" className="flex items-center gap-1 hover:underline">
                            Inspect <ArrowUpRight size={12} />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

