import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, Flame, Bike, Navigation, Thermometer, ShieldCheck, Clock, Volume2, VolumeX } from 'lucide-react';

export const LiveTrackingSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const steps = [
    {
      id: 0,
      title: 'Confirmed',
      subtitle: 'Order Encrypted & Dispatched',
      details: 'Kitchen thermal seal reserved. Kitchen AI matched raw ingredient freshness score: 99.4%.',
      icon: CheckCircle2,
      stat: '0.2s Dispatch',
      video: '/referance/clip1.mp4.mp4',
      poster: '/referance/Gemini_Generated_Image_aat9lqaat9lqaat9.png',
      temp: '420°F Sear',
    },
    {
      id: 1,
      title: 'Preparing',
      subtitle: 'Chef Craft & Macro Precision',
      details: 'Wagyu searing under 800°F ceramic woodfire. Temperature monitoring active via IR sensor.',
      icon: Flame,
      stat: '680°F Heat',
      video: '/referance/clip2.mp4.mp4',
      poster: '/referance/Gemini_Generated_Image_hcv3g0hcv3g0hcv3.png',
      temp: '680°F Heat',
    },
    {
      id: 2,
      title: 'Picked Up',
      subtitle: 'Heated Vault En Route',
      details: 'Rider vault locked at 145°F dry thermal climate. Zero condensation degradation guaranteed.',
      icon: Bike,
      stat: '145°F Vault',
      video: '/referance/clip3.mp4.mp4',
      poster: '/referance/Gemini_Generated_Image_bcqixwbcqixwbcqi.png',
      temp: '145°F Vault',
    },
    {
      id: 3,
      title: 'Arriving',
      subtitle: 'Sub-30s Proximity Alert',
      details: 'Courier entering building lobby. Hot box unlock PIN broadcasted to recipient device.',
      icon: Navigation,
      stat: 'ETA 2 MIN',
      video: '/referance/clip4.mp4.mp4',
      poster: '/referance/Gemini_Generated_Image_zbovmczbovmczbov.png',
      temp: '150°F Touchdown',
    },
  ];

  const selectStep = (stepId: number) => {
    setActiveStep(stepId);
    setIsAutoPlay(false);
  };

  // Auto-advance sequence for live demo feel
  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isAutoPlay, steps.length]);

  // Ensure video plays when step changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [activeStep]);

  return (
    <section
      id="live-tracking"
      className="relative py-28 px-6 md:px-16 lg:px-24 bg-[#0B0908] border-t border-[#F3ECE2]/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Index Header */}
        <div className="reveal flex items-center gap-3 mb-4">
          <span className="text-[11px] font-mono tracking-widest text-[#E3A63E] uppercase">
            04 / LIVE TELEMETRY RELAY
          </span>
          <span className="w-12 h-[1px] bg-[#E3A63E]/40" />
          <span className="text-[10px] font-mono text-[#4E9F6E] uppercase border border-[#4E9F6E]/30 px-2 py-0.5 bg-[#4E9F6E]/10">
            Real-time Feed Active
          </span>
        </div>

        {/* Section Headline */}
        <div className="reveal flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-normal text-[#F3ECE2] leading-[1.05] max-w-3xl">
            From kitchen heat to your doorstep in <br />
            <em className="font-light italic text-[#E3A63E]">flawless</em> sync.
          </h2>

          <div className="flex items-center gap-3 font-mono text-xs text-[#F3ECE2]/60">
            <span>Auto-relay:</span>
            <button
              type="button"
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              aria-pressed={isAutoPlay}
              aria-label={isAutoPlay ? 'Pause auto-advancing telemetry' : 'Resume auto-advancing telemetry'}
              className={`px-3 py-1 border text-[10px] tracking-widest uppercase transition-colors ${
                isAutoPlay
                  ? 'border-[#E3A63E] text-[#E3A63E] bg-[#E3A63E]/10'
                  : 'border-[#F3ECE2]/20 text-[#F3ECE2]/40'
              }`}
            >
              {isAutoPlay ? 'ACTIVE' : 'PAUSED'}
            </button>
          </div>
        </div>

        {/* Visual Milestone Track */}
        <div className="mb-12 relative">
          {/* Milestone Strip Track Line */}
          <div className="hidden md:block absolute top-7 left-0 right-0 h-[2px] bg-[#F3ECE2]/10 z-0" />
          <div
            className="hidden md:block absolute top-7 left-0 h-[2px] bg-[#E3A63E] transition-all duration-700 ease-out z-0"
            style={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
          />

          {/* Milestone Step Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10">
            {steps.map((step) => {
              const isActive = activeStep === step.id;
              const isPast = activeStep > step.id;
              const Icon = step.icon;

              return (
                <div
                  key={step.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isActive}
                  aria-label={`Show stage ${step.id + 1}: ${step.title} - ${step.subtitle}`}
                  onClick={() => selectStep(step.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      selectStep(step.id);
                    }
                  }}
                  className={`reveal cursor-pointer p-6 border transition-all duration-500 bg-[#0B0908] ${
                    isActive
                      ? 'border-[#E3A63E] bg-[#E3A63E]/10 shadow-[0_0_25px_rgba(227,166,62,0.15)]'
                      : isPast
                      ? 'border-[#F3ECE2]/30'
                      : 'border-[#F3ECE2]/10 opacity-60'
                  }`}
                >
                  {/* Step Circle Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs border transition-colors ${
                        isActive
                          ? 'bg-[#E3A63E] text-[#0B0908] border-[#E3A63E] font-bold shadow-[0_0_15px_rgba(227,166,62,0.5)]'
                          : isPast
                          ? 'bg-[#F3ECE2]/20 text-[#F3ECE2] border-[#F3ECE2]/40'
                          : 'bg-transparent text-[#F3ECE2]/40 border-[#F3ECE2]/20'
                      }`}
                    >
                      <Icon size={18} />
                    </div>
                    <span className="text-[10px] font-mono text-[#E3A63E] tracking-widest">
                      {step.stat}
                    </span>
                  </div>

                  <h3 className="font-display text-xl text-[#F3ECE2] mb-1">
                    {step.title}
                  </h3>
                  <p className="text-xs font-mono text-[#F3ECE2]/50 mb-3">
                    {step.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Live Video Monitoring Telemetry Screen */}
        <div className="reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border border-[#E3A63E]/40 bg-[#0B0908] p-6 sm:p-8">
          {/* Video Feed Monitor Frame */}
          <div className="lg:col-span-7 relative min-h-[300px] sm:min-h-[380px] bg-black border border-[#F3ECE2]/15 overflow-hidden group">
            <video
              key={steps[activeStep].video}
              ref={videoRef}
              src={steps[activeStep].video}
              poster={steps[activeStep].poster}
              aria-hidden="true"
              className="w-full h-full object-cover filter contrast-110 brightness-95"
              autoPlay
              loop
              muted={isMuted}
              playsInline
            />

            {/* Video HUD Overlays */}
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded bg-[#0B0908]/80 backdrop-blur-md border border-[#F3ECE2]/20 text-[10px] font-mono text-[#F3ECE2]">
              <span className="w-2 h-2 rounded-full bg-[#E8432E] animate-ping" />
              LIVE_CAM_FEED // CLIP 0{activeStep + 1}
            </div>

            <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsMuted(!isMuted)}
                aria-label={isMuted ? 'Unmute preview video' : 'Mute preview video'}
                className="p-2 rounded bg-[#0B0908]/80 text-[#F3ECE2]/80 hover:text-[#E3A63E] border border-[#F3ECE2]/20 backdrop-blur-md"
                title={isMuted ? 'Unmute Video' : 'Mute Video'}
              >
                {isMuted ? <VolumeX aria-hidden="true" size={14} /> : <Volume2 aria-hidden="true" size={14} />}
              </button>
            </div>

            {/* Bottom HUD Bar */}
            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between p-3 bg-[#0B0908]/90 backdrop-blur-md border border-[#F3ECE2]/15 font-mono text-xs text-[#F3ECE2]/80">
              <div className="flex items-center gap-3">
                <span className="text-[#E3A63E] font-bold">{steps[activeStep].title.toUpperCase()}</span>
                <span className="text-[#F3ECE2]/30">|</span>
                <span className="text-[11px] text-[#F3ECE2]/60">{steps[activeStep].subtitle}</span>
              </div>
              <div className="text-[10px] text-[#4E9F6E] uppercase tracking-widest border border-[#4E9F6E]/40 px-2 py-0.5">
                THERMAL_LOCK: OK
              </div>
            </div>
          </div>

          {/* Telemetry Control & Metrics Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between pt-4 lg:pt-0">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#E3A63E] uppercase tracking-widest mb-3">
                <span className="w-2 h-2 rounded-full bg-[#E3A63E] animate-ping" />
                TELEMETRY FEED // STAGE {activeStep + 1} OF 4
              </div>

              <h4 className="font-display text-3xl text-[#F3ECE2] mb-3">
                {steps[activeStep].title}: {steps[activeStep].subtitle}
              </h4>

              <p className="text-sm text-[#F3ECE2]/65 font-light leading-relaxed mb-6">
                {steps[activeStep].details}
              </p>
            </div>

            <div className="space-y-3 font-mono text-xs border-t border-[#F3ECE2]/10 pt-6">
              <div className="flex items-center justify-between p-3 border border-[#F3ECE2]/10 bg-[#F3ECE2]/5">
                <span className="flex items-center gap-2 text-[#F3ECE2]/70">
                  <Thermometer aria-hidden="true" size={15} className="text-[#E3A63E]" /> Active Thermal Reading
                </span>
                <span className="text-[#E3A63E] font-bold">{steps[activeStep].temp}</span>
              </div>

              <div className="flex items-center justify-between p-3 border border-[#F3ECE2]/10 bg-[#F3ECE2]/5">
                <span className="flex items-center gap-2 text-[#F3ECE2]/70">
                  <ShieldCheck aria-hidden="true" size={15} className="text-[#4E9F6E]" /> Freshness Seal Verification
                </span>
                <span className="text-[#4E9F6E] font-bold">99.4% OPTIMAL</span>
              </div>

              <div className="flex items-center justify-between p-3 border border-[#F3ECE2]/10 bg-[#F3ECE2]/5">
                <span className="flex items-center gap-2 text-[#F3ECE2]/70">
                  <Clock aria-hidden="true" size={15} className="text-[#E8432E]" /> Dispatch Timestamp
                </span>
                <span className="text-[#F3ECE2]">19:24:00 GMT</span>
              </div>

              {/* Step Navigation Pill Bar */}
              <div className="pt-2 flex items-center justify-between gap-2">
                <span className="text-[10px] uppercase text-[#F3ECE2]/40">Switch Stage:</span>
                <div className="flex items-center gap-1">
                  {steps.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-pressed={activeStep === s.id}
                      aria-label={`Switch to stage ${s.id + 1}: ${s.title}`}
                      onClick={() => selectStep(s.id)}
                      className={`px-3 py-1 text-[10px] font-mono border transition-all ${
                        activeStep === s.id
                          ? 'border-[#E3A63E] text-[#E3A63E] bg-[#E3A63E]/10 font-bold'
                          : 'border-[#F3ECE2]/10 text-[#F3ECE2]/50 hover:text-[#F3ECE2]'
                      }`}
                    >
                      0{s.id + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

