import React from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * LearningActivity Component
 * A premium, minimalist version of the activity tracker.
 * Focuses on refined typography, smaller font scales, and elegant spacing.
 */
const LearningActivity = () => {
  // Mock data representing the state of each day
  const calendarData = [
    { day: 1, status: 'default' }, { day: 2, status: 'default' }, { day: 3, status: 'course' },
    { day: 4, status: 'login' }, { day: 5, status: 'quiz' }, { day: 6, status: 'course' },
    { day: 7, status: 'login' }, { day: 8, status: 'default' }, { day: 9, status: 'login' },
    { day: 10, status: 'login' }, { day: 11, status: 'default' }, { day: 12, status: 'course' },
    { day: 13, status: 'login' }, { day: 14, status: 'default' }, { day: 15, status: 'login' },
    { day: 16, status: 'login' }, { day: 17, status: 'login' }, { day: 18, status: 'quiz' },
    { day: 19, status: 'default' }, { day: 20, status: 'default' }, { day: 21, status: 'login' },
    { day: 22, status: 'default' }, { day: 23, status: 'default' }, { day: 24, status: 'course' },
    { day: 25, status: 'default' }, { day: 26, status: 'default' }, { day: 27, status: 'default' },
    { day: 28, status: 'quiz' }, { day: 29, status: 'default' }, { day: 30, status: 'default' },
    { day: 31, status: 'default' }
  ];

  const getStatusStyles = (status) => {
    switch (status) {
      case 'login':
        return 'bg-[#E2FBE9] text-[#1B4332]'; // Softer Green
      case 'quiz':
        return 'bg-[#FFF0E0] text-[#843D13]'; // Softer Orange
      case 'course':
        return 'bg-[#E0F2FE] text-[#075985]'; // Softer Blue
      default:
        return 'bg-[#F8FAFC] text-[#94A3B8]'; // Minimal Slate Gray
    }
  };

  return (
    <div 
      className="bg-white rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100/50 overflow-hidden font-sans"
      style={{ width: '307px', height: '264px' }}
    >
      {/* Header Section */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[17px] font-bold tracking-tight text-[#1A1A1A]">Learning Activity</h2>
          
          {/* Minimalist Dropdown */}
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 rounded-full text-[11px] font-semibold text-gray-500 hover:bg-gray-100 transition-all border border-gray-100">
            This month
            <ChevronDown size={12} strokeWidth={3} className="text-gray-400" />
          </button>
        </div>

        {/* Minimalist Subtitle */}
        <p className="text-[#64748B] text-[12px] mb-4 flex items-center gap-1.5">
          You showed up on <span className="font-bold text-[#1A1A1A]">18 days</span> this month <span className="text-[13px]">🔥</span>
        </p>

        {/* Refined Calendar Grid */}
        <div className="grid grid-cols-9 gap-1">
          {calendarData.map((item) => (
            <div
              key={item.day}
              className={`aspect-square flex items-center justify-center rounded-md text-[10px] font-semibold transition-all hover:scale-105 cursor-default ${getStatusStyles(item.status)}`}
            >
              {item.day}
            </div>
          ))}
        </div>
      </div>

      {/* Premium Legend Section */}
      <div className="px-4 py-3 bg-[#FAFAFA] border-t border-gray-50">
        <div className="grid grid-cols-2 gap-x-3 gap-y-2">
          <LegendItem color="bg-[#E2FBE9]" label="Logged in" />
          <LegendItem color="bg-[#FFF0E0]" label="3 Quiz attempts" />
          <LegendItem color="bg-[#E0F2FE]" label="4 New course" />
        </div>
      </div>
    </div>
  );
};

/**
 * Reusable Legend Item for cleaner code
 */
const LegendItem = ({ color, label }) => (
  <div className="flex items-center gap-2">
    <div className={`w-2.5 h-2.5 rounded-full ${color}`}></div>
    <span className="text-[#64748B] text-[11px] font-medium tracking-tight whitespace-nowrap">{label}</span>
  </div>
);

export default LearningActivity;
