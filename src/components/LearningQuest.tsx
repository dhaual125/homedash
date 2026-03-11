import React from 'react';

export default function LearningQuest() {
  return (
    <>
      {/* Font import for perfect matching rounded typography */}
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@500;600;700;800&display=swap');`}
      </style>

      {/* Main Card Container Only - Exact dimensions 307x366 */}
      <div 
        className="relative w-[307px] h-[366px] rounded-[36px] p-4 flex flex-col overflow-hidden shadow-2xl"
        style={{
          background: 'linear-gradient(180deg, #4c5b73 0%, #89a5c0 45%, #c0d4e6 100%)',
          fontFamily: "'Nunito', sans-serif",
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)'
        }}
      >
        {/* Subtle Noise Texture for premium look */}
        <svg className="pointer-events-none absolute inset-0 opacity-[0.15] mix-blend-overlay w-full h-full z-0">
          <filter id="noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>

        {/* Header Section */}
        <div className="flex items-center gap-1.5 mb-2 relative z-10">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="12" fill="white"/>
            <path d="M9.5 9.5C9.5 8.11929 10.6193 7 12 7C13.3807 7 14.5 8.11929 14.5 9.5C14.5 10.5 13.5 11 12.5 11.5C12 11.75 12 12.5 12 12.5M12 15.5V15.51" stroke="#4c5b73" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <h1 className="text-[18px] font-bold text-white tracking-[0.03em] leading-none">
            Learning Quest
          </h1>
        </div>

        {/* Subtitle text */}
        <p className="text-[11px] text-white/90 leading-[1.3] mb-2.5 relative z-10 font-semibold tracking-wide">
          Based on yesterday's class, solve this to unlock today's key.
        </p>

        {/* Tags Section */}
        <div className="flex gap-1.5 mb-3 relative z-10">
          <span className="bg-[#adc4b6] text-[#2c4033] px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wide shadow-sm">
            Laws of motion
          </span>
          <span className="bg-[#ccbbc8] text-[#3e2b3c] px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wide shadow-sm">
            Level 1
          </span>
        </div>

        {/* Questions Area */}
        <div className="relative flex-1 z-10 mb-3">
          
          {/* Active Question (Q1) */}
          <div className="bg-[#4e5d79] rounded-[14px] p-[12px] shadow-lg relative z-20" style={{
            background: 'linear-gradient(135deg, #53627D 0%, #4A5873 100%)'
          }}>
            <div className="flex items-start gap-1.5">
              <span className="text-white/80 font-bold text-[10px]">Q.1</span>
              <p className="text-white text-[10px] leading-[1.3] tracking-wide font-semibold">
                According to Newton's First Law, a body will continue to remain at rest or in uniform motion unless acted upon by:
              </p>
            </div>
          </div>

          {/* Faded Next Question (Q2) */}
          <div className="bg-[#5a6b86]/30 rounded-[14px] p-[12px] mt-1 opacity-60 relative z-0">
            <div className="flex items-start gap-1.5">
              <span className="text-white/50 font-bold text-[10px]">Q.2</span>
              <p className="text-white/50 text-[10px] leading-[1.3] tracking-wide font-semibold">
                What is the unit of force?
              </p>
            </div>
          </div>

          {/* Floating Key Icon Container */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[75px] w-[60px] h-[36px] bg-[#323232] rounded-[10px] shadow-[0_4px_12px_rgba(0,0,0,0.4)] flex items-center justify-center z-30 border border-white/10">
            <span className="text-[14px] drop-shadow-md" style={{ transform: 'rotate(-15deg)' }}>🔑</span>
          </div>

        </div>

        {/* Bottom Fade Gradient Mask */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-[60px] pointer-events-none z-20"
          style={{
            background: 'linear-gradient(to top, #c0d4e6 20%, rgba(192, 212, 230, 0.8) 40%, rgba(192, 212, 230, 0) 100%)'
          }}
        />

        {/* Bottom CTA Button */}
        <button 
          className="w-full bg-white text-black font-bold text-[11px] tracking-wide py-[8px] rounded-full mt-auto relative z-30 transition-all duration-200 hover:shadow-lg active:scale-[0.98]"
          style={{
            background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.1), 0 2px 4px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
          }}
        >
          Take the Challenge
        </button>

      </div>
    </>
  );
}
