'use client';

import React from 'react';
import { Paperclip, Star, ChevronLeft, ChevronRight, Check } from 'lucide-react';

/**
 * ClassReviewCard Component
 * Pixel-perfect recreation matching the reference image
 */
const ClassReviewCard = () => {
  return (
    <div 
      className="bg-white rounded-2xl p-6 relative font-sans border border-gray-100"
      style={{ width: '503px', height: '236px' }}
    >
      {/* Header with checkmark and title */}
      <div className="flex items-center gap-2 mb-4">
        <Check className="w-4 h-4 text-gray-600" />
        <h3 className="text-base font-semibold text-gray-900">
          Review last class lesson
        </h3>
      </div>

      {/* Time badge and files link */}
      <div className="flex justify-between items-center mb-6">
        <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">
          2 days ago
        </span>
        <button className="flex items-center gap-1 text-blue-600 text-sm font-medium hover:underline">
          <Paperclip size={14} className="rotate-45" />
          Files shared (3)
        </button>
      </div>

      {/* Main content */}
      <div className="flex justify-between items-start mb-6">
        {/* Left side - Title and instructor */}
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-gray-900 leading-tight mb-4">
            Network Security<br />Basics
          </h2>
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150" 
                alt="Cercei Lannister"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/40'; }}
              />
            </div>
            <div>
              <p className="text-sm text-gray-700">
                by <span className="font-semibold">Cercei Lannister</span>
              </p>
              <button className="flex items-center gap-1 text-yellow-600 text-xs hover:opacity-80">
                <Star size={12} />
                Rate
              </button>
            </div>
          </div>
        </div>

        {/* Right side - Stats and button */}
        <div className="text-right">
          <div className="flex gap-8 mb-4">
            <div>
              <p className="text-xl font-bold text-gray-900">
                6<span className="text-gray-400 text-sm font-normal">/15</span>
              </p>
              <p className="text-xs text-gray-500">Quiz score</p>
            </div>
            <div>
              <p className="text-xl font-bold text-gray-900">1h 30m</p>
              <p className="text-xs text-gray-500">Duration</p>
            </div>
          </div>
          
          <button className="bg-white border border-gray-300 text-gray-700 px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors">
            Reschedule
          </button>
        </div>
      </div>

      {/* Pagination at bottom */}
      <div className="flex items-center justify-end gap-3 text-gray-400 text-sm">
        <button className="hover:text-gray-600">
          <ChevronLeft size={16} />
        </button>
        <span className="text-gray-900 font-medium">1</span>
        <span>of</span>
        <span>3</span>
        <button className="hover:text-gray-600">
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default ClassReviewCard;
