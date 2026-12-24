import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { DISHES } from '../data/dishes';
import { Flame, Play, Pause, Sparkles, Eye } from 'lucide-react';

const MoodEmberCanvas = lazy(() =>
  import('./MoodEmber/MoodEmberCanvas').then((module) => ({ default: module.MoodEmberCanvas }))
);

interface HeroSectionProps {
  activeMood: 'tired' | 'healthy' | 'celebratory';
  setActiveMood: (mood: 'tired' | 'healthy' | 'celebratory') => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeMood,
  setActiveMood,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [emberMode, setEmberMode] = useState<'liquid' | 'orb' | 'stellar'>('liquid');
  const [currentClipIndex, setCurrentClipIndex] = useState(0);

  const videoClips = [
    { src: '/referance/clip1.mp4.mp4', label: 'Wagyu Searing', mood: 'tired' },
    { src: '/referance/clip2.mp4.mp4', label: 'Plating & Vapor', mood: 'healthy' },
    { src: '/referance/clip3.mp4.mp4', label: 'Thermal Vault Dispatch', mood: 'celebratory' },
    { src: '/referance/clip4.mp4.mp4', label: 'Doorstep Touchdown', mood: 'tired' },
  ];

  // Component-level Parallax transforms via Framer Motion useScroll
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-35%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  // Sync video clip with active mood changes
  useEffect(() => {
    if (activeMood === 'tired') {
      setCurrentClipIndex(0);
      setEmberMode('liquid');
    } else if (activeMood === 'healthy') {
      setCurrentClipIndex(1);
      setEmberMode('orb');
    } else if (activeMood === 'celebratory') {
      setCurrentClipIndex(2);
      setEmberMode('stellar');
    }
  }, [activeMood]);

  // Lazy-mount video when hero enters viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && videoRef.current) {
            videoRef.current.play().catch(() => {});
            setIsPlaying(true);
          } else if (videoRef.current) {
            videoRef.current.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [currentClipIndex]);

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full pt-32 pb-20 px-6 md:px-16 lg:px-24 flex items-center overflow-hidden bg-[#0B0908]"
    >
      {/* Ambient Parallax Stitched Video Layer with Reference Clip */}
      <motion.div
        aria-hidden="true"
        style={{ y: videoY, scale: videoScale }}
        className="absolute inset-0 z-0 pointer-events-none opacity-25 overflow-hidden transition-opacity duration-700"
      >
        <video
          key={videoClips[currentClipIndex].src}
          ref={videoRef}
          className="w-full h-full object-cover filter brightness-50 contrast-125 saturate-75"
          loop
          muted
          playsInline
          autoPlay
          poster="/referance/Gemini_Generated_Image_aat9lqaat9lqaat9.png"
        >
          <source src={videoClips[currentClipIndex].src} type="video/mp4" />
        </video>
        {/* Soft Radial Vignette Overlay into stage #0B0908 */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#0B0908]/80 to-[#0B0908]" />
      </motion.div>

      {/* Main Asymmetric Grid with Parallax Scroll Transform */}
      <motion.div
        style={{ y: copyY, opacity: copyOpacity }}
        className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
      >
        {/* Left Column (Editorial Headline + Narrative) */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Micro Index Tag */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="text-[11px] font-mono tracking-widest text-[#E3A63E] uppercase flex items-center gap-2">
              <Sparkles aria-hidden="true" size={13} className="text-[#E3A63E] animate-pulse" />
              01 / Ambient Discovery
            </span>
            <span className="w-8 h-[1px] bg-[#E3A63E]/40" />
            <span className="text-[11px] font-mono text-[#F3ECE2]/40 tracking-wider">
              VER 2.4 ENGINE
            </span>
          </motion.div>

          {/* Fraunces Headline with Italic Emphasis */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl sm:text-7xl lg:text-8xl font-normal tracking-tight text-[#F3ECE2] leading-[0.92] mb-8"
          >
            Food that <br />
            <em className="font-light italic text-[#E3A63E] pr-2">understands</em>
            <br />
            how your day felt.
          </motion.h1>

          {/* Quiet Subordinate Text with Generous Margin */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-lg text-[#F3ECE2]/60 font-light leading-relaxed max-w-xl mb-8"
          >
            No endless scrolling through 500 identical menus. Foodooo senses
            your neuro-metabolic state, weather, and fatigue levels — curating
            the exact dish your body craves right now.
          </motion.p>

          {/* Mood Quick Selector Pill Bar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8 w-full"
          >
            <span className="text-xs uppercase tracking-widest font-mono text-[#F3ECE2]/40">
              Select Mood:
            </span>
            <div className="flex items-center gap-2 p-1.5 rounded-full border border-[#F3ECE2]/15 bg-[#0B0908]/90 backdrop-blur-md">
              {(['tired', 'healthy', 'celebratory'] as const).map((m) => {
                const isActive = activeMood === m;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setActiveMood(m)}
                    aria-pressed={isActive}
                    className={`px-5 py-2 rounded-full text-xs font-mono tracking-wider uppercase transition-all duration-300 ${
                      isActive
                        ? m === 'healthy'
                          ? 'bg-[#4E9F6E] text-[#0B0908] font-bold shadow-[0_0_20px_rgba(78,159,110,0.4)]'
                          : m === 'celebratory'
                          ? 'bg-[#E8432E] text-[#0B0908] font-bold shadow-[0_0_20px_rgba(232,67,46,0.4)]'
                          : 'bg-[#E3A63E] text-[#0B0908] font-bold shadow-[0_0_20px_rgba(227,166,62,0.4)]'
                        : 'text-[#F3ECE2]/60 hover:text-[#F3ECE2] hover:bg-[#F3ECE2]/5'
                    }`}
                  >
                    {m}
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Featured Mood Dishes Thumbnail Carousel Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.4 }}
            className="mb-8 w-full max-w-xl p-3 border border-[#F3ECE2]/10 bg-[#0B0908]/80 backdrop-blur-md rounded-lg"
          >
            <div className="flex items-center justify-between mb-3 px-1 text-[10px] font-mono text-[#F3ECE2]/50 uppercase tracking-widest">
              <span>Curated Dishes ({activeMood.toUpperCase()})</span>
              <a href="#mood-rail" className="text-[#E3A63E] hover:underline flex items-center gap-1">
                View Rail <Eye aria-hidden="true" size={10} />
              </a>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {DISHES.filter((d) => d.mood === activeMood).map((dish) => (
                <a
                  key={dish.id}
                  href="#mood-rail"
                  className="group relative flex items-center gap-3 p-2 bg-[#F3ECE2]/5 border border-[#F3ECE2]/10 hover:border-[#E3A63E] transition-all rounded"
                >
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-12 h-12 object-cover rounded filter brightness-90 group-hover:scale-105 transition-transform"
                  />
                  <div className="overflow-hidden">
                    <div className="text-xs font-display text-[#F3ECE2] group-hover:text-[#E3A63E] truncate">
                      {dish.name}
                    </div>
                    <div className="text-[10px] font-mono text-[#F3ECE2]/50 truncate">
                      {dish.calories} kcal · {dish.prepTime}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Video Clip Controller Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
            className="pt-6 border-t border-[#F3ECE2]/10 flex flex-wrap items-center justify-between gap-4 w-full max-w-xl"
          >
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={togglePlayPause}
                className="p-2.5 rounded-full border border-[#E3A63E]/40 text-[#E3A63E] hover:bg-[#E3A63E] hover:text-[#0B0908] transition-colors"
                title={isPlaying ? 'Pause Background' : 'Play Background'}
                aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
              >
                {isPlaying ? <Pause aria-hidden="true" size={14} /> : <Play aria-hidden="true" size={14} />}
              </button>
              <div className="font-mono text-xs text-[#F3ECE2]/70">
                <span className="text-[10px] text-[#F3ECE2]/40 block uppercase">Cinematic Feed</span>
                <span className="text-[#E3A63E] font-semibold">{videoClips[currentClipIndex].label}</span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 bg-[#F3ECE2]/5 p-1 rounded border border-[#F3ECE2]/10">
              {videoClips.map((_clip, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentClipIndex(idx)}
                  aria-pressed={currentClipIndex === idx}
                  aria-label={`Show clip ${idx + 1}: ${videoClips[idx].label}`}
                  className={`px-2.5 py-1 text-[10px] font-mono transition-colors rounded ${
                    currentClipIndex === idx
                      ? 'bg-[#E3A63E] text-[#0B0908] font-bold'
                      : 'text-[#F3ECE2]/50 hover:text-[#F3ECE2]'
                  }`}
                >
                  CLIP 0{idx + 1}
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Stage (Signature Hero Focal Element: The Mood Ember Canvas + 3D Shape Mode Switcher) */}
        <div className="lg:col-span-5 relative flex flex-col items-center justify-center min-h-[420px] lg:min-h-[600px]">
          {/* Outer Ambient Glow Ring */}
          <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-[#F3ECE2]/5 animate-pulse-slow pointer-events-none" />
          <div className="absolute w-80 h-80 sm:w-[420px] sm:h-[420px] rounded-full border border-[#E3A63E]/10 pointer-events-none" />

          {/* Interactive Ember Shape Mode Switcher (Reference Image yrv8lh inspired) */}
          <div className="z-20 mb-4 flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#F3ECE2]/15 bg-[#0B0908]/90 backdrop-blur-md">
            <span className="text-[10px] font-mono text-[#F3ECE2]/40 uppercase tracking-wider mr-1">
              Ember Geometry:
            </span>
            {(
              [
                { id: 'liquid', label: 'Fluid Blob' },
                { id: 'orb', label: 'Crystal Orb' },
                { id: 'stellar', label: 'Stellar Star' },
              ] as const
            ).map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setEmberMode(mode.id)}
                aria-pressed={emberMode === mode.id}
                className={`px-3 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase transition-colors ${
                  emberMode === mode.id
                    ? 'bg-[#E3A63E] text-[#0B0908] font-bold shadow-[0_0_12px_rgba(227,166,62,0.4)]'
                    : 'text-[#F3ECE2]/60 hover:text-[#F3ECE2] hover:bg-[#F3ECE2]/5'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          {/* The Mood Ember WebGL Canvas (lazy-loaded to keep the initial bundle lean) */}
          <Suspense
            fallback={
              <div
                aria-hidden="true"
                className="relative w-full h-[380px] sm:h-[500px] md:h-[600px] flex items-center justify-center pointer-events-none"
              >
                <div className="w-56 h-56 rounded-full bg-[radial-gradient(circle_at_35%_30%,#F5C045,#E3A63E_45%,#A03C28_100%)] opacity-60 blur-sm animate-pulse-slow" />
              </div>
            }
          >
            <MoodEmberCanvas mood={activeMood} emberMode={emberMode} />
          </Suspense>

          {/* Reference Imagery & HUD Overlay Tag on Ember */}
          <div className="absolute bottom-2 right-2 pointer-events-none flex items-center gap-2 px-3 py-1.5 rounded border border-[#F3ECE2]/10 bg-[#0B0908]/90 text-[10px] font-mono text-[#F3ECE2]/60 backdrop-blur-sm">
            <Flame aria-hidden="true" size={12} className="text-[#E3A63E] animate-bounce" />
            NOISE_CORE // {emberMode.toUpperCase()} // FREQ {activeMood.toUpperCase()}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

