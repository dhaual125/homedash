"use client";
import React, { useState } from 'react';
import { BookOpen, ChevronDown } from 'lucide-react';

const chartData = [
  { study: 2.5, test: 1.2, date: 'Mar 1' },
  { study: 3.1, test: 0.8, date: 'Mar 2' },
  { study: 4.2, test: 1.5, date: 'Mar 3' },
  { study: 2.8, test: 2.1, date: 'Mar 4' },
  { study: 3.5, test: 1.8, date: 'Mar 5' },
  { study: 4.1, test: 1.3, date: 'Mar 6' },
  { study: 2.9, test: 2.4, date: 'Mar 7' },
  { study: 3.8, test: 1.6, date: 'Mar 8' },
  { study: 4.5, test: 1.9, date: 'Mar 9' },
  { study: 3.2, test: 1.1, date: 'Mar 10' },
  { study: 2.7, test: 2.2, date: 'Mar 11' },
  { study: 3.9, test: 1.4, date: 'Mar 12' },
  { study: 4.3, test: 1.7, date: 'Mar 13' },
  { study: 3.6, test: 2.0, date: 'Mar 14' },
  { study: 2.4, test: 1.5, date: 'Mar 15' },
];

export default function LearningHoursChart() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [period, setPeriod] = useState('This month');
  
  const maxHours = 5;
  const chartHeight = 140;
  const chartWidth = 380;

  const formatTime = (hours) => {
    const h = Math.floor(hours);
    const m = Math.round((hours - h) * 60);
    return `${h}h ${m}m`;
  };

  return (
    <div 
      className="bg-white rounded-[24px] shadow-[0_4px_30px_rgba(0,0,0,0.03)] border border-[#F0F2F5] p-[32px]"
      style={{ width: '539px', height: '323px' }}
    >
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <BookOpen className="w-5 h-5 text-[#1A1D1F]" />
          <h2 className="text-lg font-semibold text-[#1A1D1F]">Learning Hours</h2>
        </div>
        <button 
          onClick={() => setPeriod(period === 'This month' ? 'Last month' : 'This month')}
          className="flex items-center gap-2 border border-[#EFEFEF] hover:bg-gray-50 transition-colors px-3 py-1.5 rounded-lg text-sm font-medium text-[#1A1D1F]"
        >
          {period}
          <ChevronDown className="w-4 h-4 text-[#9A9FA5]" />
        </button>
      </div>

      {/* Chart */}
      <div className="relative" style={{ height: chartHeight + 20 }}>
        {/* Grid */}
        {[0, 1, 2, 3, 4, 5].map(val => (
          <div key={val} className="absolute w-full" style={{ bottom: `${(val / maxHours) * chartHeight + 20}px` }}>
            {val > 0 && <div className="border-t border-gray-200 ml-10"></div>}
            <span className="absolute left-0 -top-2 text-xs text-gray-500 font-medium">{val}h</span>
          </div>
        ))}
        
        {/* Chart Area */}
        <div className="absolute left-10 top-0">
          <svg width={chartWidth} height={chartHeight} className="overflow-visible">
            <defs>
              <linearGradient id="studyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6B89FA" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#6B89FA" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="testGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F4A78A" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#F4A78A" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            
            {/* Study Area */}
            <path
              d={`M 0,${chartHeight} ${chartData.map((d, i) => 
                `L ${(i / (chartData.length - 1)) * chartWidth},${chartHeight - (d.study / maxHours) * chartHeight}`
              ).join(' ')} L ${chartWidth},${chartHeight} Z`}
              fill="url(#studyGrad)"
            />
            
            {/* Test Area */}
            <path
              d={`M 0,${chartHeight} ${chartData.map((d, i) => 
                `L ${(i / (chartData.length - 1)) * chartWidth},${chartHeight - (d.test / maxHours) * chartHeight}`
              ).join(' ')} L ${chartWidth},${chartHeight} Z`}
              fill="url(#testGrad)"
            />
            
            {/* Study Line */}
            <path
              d={`M ${chartData.map((d, i) => 
                `${(i / (chartData.length - 1)) * chartWidth},${chartHeight - (d.study / maxHours) * chartHeight}`
              ).join(' L ')}`}
              fill="none"
              stroke="#6B89FA"
              strokeWidth="2.5"
            />
            
            {/* Test Line */}
            <path
              d={`M ${chartData.map((d, i) => 
                `${(i / (chartData.length - 1)) * chartWidth},${chartHeight - (d.test / maxHours) * chartHeight}`
              ).join(' L ')}`}
              fill="none"
              stroke="#F4A78A"
              strokeWidth="2.5"
            />
            
            {/* Interactive Points */}
            {chartData.map((d, i) => {
              const x = (i / (chartData.length - 1)) * chartWidth;
              const studyY = chartHeight - (d.study / maxHours) * chartHeight;
              const testY = chartHeight - (d.test / maxHours) * chartHeight;
              
              return (
                <g key={i}>
                  <circle
                    cx={x}
                    cy={studyY}
                    r={hoveredIndex === i ? "4" : "3"}
                    fill="#6B89FA"
                    stroke="white"
                    strokeWidth="2"
                    className="cursor-pointer transition-all"
                    onMouseEnter={() => setHoveredIndex(i)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  />
                  <circle
                    cx={x}
                    cy={testY}
                    r={hoveredIndex === i ? "4" : "3"}
                    fill="#F4A78A"
                    stroke="white"
                    strokeWidth="2"
                    className="cursor-pointer transition-all"
                    onMouseEnter={() => setHoveredIndex(i)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  />
                </g>
              );
            })}
          </svg>
        </div>
        
        {/* Tooltip */}
        {hoveredIndex !== null && (
          <div 
            className="absolute bg-gray-900 text-white p-2.5 rounded-lg shadow-lg z-10 pointer-events-none transform -translate-x-1/2"
            style={{
              left: `${40 + (hoveredIndex / (chartData.length - 1)) * chartWidth}px`,
              top: '-55px'
            }}
          >
            <div className="text-xs font-medium mb-1">{chartData[hoveredIndex].date}</div>
            <div className="flex flex-col gap-1 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#6B89FA] rounded-full"></div>
                Study: {formatTime(chartData[hoveredIndex].study)}
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#F4A78A] rounded-full"></div>
                Test: {formatTime(chartData[hoveredIndex].test)}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* X-axis labels */}
      <div className="flex justify-between ml-10 mr-4 mt-2">
        {['Mar 1', 'Mar 5', 'Mar 9', 'Mar 13', 'Mar 15'].map((label, i) => (
          <span key={i} className="text-xs text-gray-500 font-medium">{label}</span>
        ))}
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 mt-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-[#6B89FA] rounded-full"></div>
          <span className="text-sm text-gray-700">Study</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-[#F4A78A] rounded-full"></div>
          <span className="text-sm text-gray-700">Test</span>
        </div>
      </div>
    </div>
  );
}
