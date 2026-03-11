import React from 'react';

export default function HeroBanner() {
  return (
    <div 
      className="relative overflow-hidden border border-orange-100/50 font-sans"
      style={{
        width: '735px',
        height: '212px',
        borderRadius: '16px',
        background: 'linear-gradient(110deg, #fdf6f1 28%, #fad3ab 54%, #f59f56 78%, #634375 100%)'
      }}
    >
      {/* Top Right Controls */}
      <div className="absolute top-5 right-6 flex items-center space-x-5 z-20">
        {/* Pagination Dots */}
        <div className="flex items-center space-x-1.5">
          <div className="w-5 h-1.5 rounded-full bg-[#8c6746]"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white opacity-80"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white opacity-80"></div>
        </div>
        
        {/* Arrow Buttons */}
        <div className="flex items-center space-x-2">
          <button className="w-7 h-7 rounded-full bg-[#fae5d2] flex items-center justify-center text-gray-700 hover:bg-[#f3d6bd] transition-colors">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button className="w-7 h-7 rounded-full bg-[#fae5d2] flex items-center justify-center text-gray-700 hover:bg-[#f3d6bd] transition-colors">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 py-4 w-[65%]">
        <h1 className="text-[30px] font-bold text-[#2d2d2d] leading-[1.1] tracking-tight mb-3">
          Your Perfect Tutor, Matched by AI
        </h1>
        <p className="text-[14px] text-[#5c5c5c] leading-relaxed max-w-[360px] mb-8">
          No more guessing. Meet tutors aligned with your learning goals and career path.
        </p>
        <button className="bg-[#f5a361] hover:bg-[#e89655] transition-colors text-[#1a1a1a] font-semibold text-[14.5px] px-6 py-2.5 rounded-full shadow-sm">
          Find my match
        </button>
      </div>

      {/* Right Illustration */}
      <div className="absolute right-[-30px] bottom-[-40px] w-[280px] h-[280px] pointer-events-none z-0 opacity-90">
        <svg viewBox="0 0 200 200" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="domeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          
          <g transform="translate(15, 20) rotate(-15 100 100)">
            <path 
              d="M 45 175 L 45 85 A 55 55 0 0 1 155 85 L 155 175 Z" 
              fill="url(#domeGrad)" 
              stroke="#ffffff" 
              strokeWidth="1.2"
              strokeOpacity="0.8"
            />
            
            <ellipse 
              cx="100" 
              cy="125" 
              rx="90" 
              ry="18" 
              transform="rotate(28 100 125)" 
              fill="none" 
              stroke="#ffffff" 
              strokeWidth="1"
              strokeOpacity="0.9"
            />

            <path 
              d="M 100 55 Q 100 105 150 105 Q 100 105 100 155 Q 100 105 50 105 Q 100 105 100 55 Z" 
              fill="#ffffff" 
              fillOpacity="0.7"
              transform="rotate(15 100 105)"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
