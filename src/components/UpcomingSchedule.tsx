"use client";
import React, { useState } from 'react';
import {
  Hourglass,
  Clock,
  Sun,
  Calendar,
  Volume2,
  Star,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const SCHEDULES = [
  {
    id: 1,
    title: <>English Speaking -<br />Intermediate</>,
    startsIn: "4hr 5min",
    time: "2:00 PM - 3:00 PM",
    date: "14 May, 2024",
    tutorName: "Cersei Lannister",
    tutorImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    rating: 4,
    lessons: 2400
  },
  {
    id: 2,
    title: <>Advanced Mathematics -<br />Calculus</>,
    startsIn: "1d 2hr",
    time: "10:00 AM - 11:30 AM",
    date: "15 May, 2024",
    tutorName: "Jon Snow",
    tutorImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    rating: 4.8,
    lessons: 1250
  },
  {
    id: 3,
    title: <>Web Development -<br />React.js</>,
    startsIn: "3d 5hr",
    time: "6:00 PM - 8:00 PM",
    date: "17 May, 2024",
    tutorName: "Arya Stark",
    tutorImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    rating: 4.9,
    lessons: 890
  }
];

export default function UpcomingSchedule() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % SCHEDULES.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + SCHEDULES.length) % SCHEDULES.length);
  };

  const currentCard = SCHEDULES[currentIndex];

  return (
    <div style={{ width: '735px', height: '284px' }}>
      {/* Section Header */}
      <div className="flex items-center gap-2 mb-4 text-[#333333]">
        <Hourglass className="w-5 h-5 text-gray-700" />
        <h2 className="font-bold text-sm tracking-wide">Upcoming Schedule</h2>
      </div>

      {/* Card Stack Container */}
      <div className="relative h-[240px]">
        {/* Background Stack Illusion */}
        <div className="absolute top-2 -right-3 bottom-0 w-full bg-white border border-gray-200 rounded-[24px] shadow-sm z-0"></div>
        <div className="absolute top-1 -right-1.5 bottom-0 w-full bg-white border border-gray-200 rounded-[24px] shadow-sm z-0"></div>

        {/* Main Card */}
        <div className="relative z-10 bg-white border border-gray-100 rounded-[24px] p-6 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)] flex flex-row justify-between items-center gap-6 h-full">
          
          {/* Left Side: Details */}
          <div className="flex-1 w-full h-full flex flex-col justify-between">
            {/* Status Badge */}
            <div className="flex items-center gap-1.5 bg-[#f8f9fa] text-gray-500 px-3 py-1.5 rounded-md text-[13px] w-max border border-gray-100">
              <Clock className="w-4 h-4" />
              <span>
                Starts in <span className="font-bold text-gray-800">{currentCard.startsIn}</span>
              </span>
            </div>

            {/* Title */}
            <h1 className="text-[24px] font-extrabold text-[#1f2937] leading-tight tracking-tight">
              {currentCard.title}
            </h1>

            {/* Date & Time Info */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-gray-500 font-medium">
              <span className="flex items-center gap-1">
                {currentCard.time}
              </span>
              <span className="flex items-center gap-1.5">
                <Sun className="w-4 h-4 text-gray-400" />
                Afternoon
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-gray-400" />
                {currentCard.date}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <button className="bg-[#2B3553] hover:bg-[#1f263d] transition-colors text-white px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide">
                Join now
              </button>
              <button className="bg-white border border-gray-200 hover:bg-gray-50 transition-colors text-gray-700 px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide shadow-sm">
                Reschedule
              </button>
            </div>
          </div>

          {/* Right Side: Tutor Profile */}
          <div className="w-[200px] flex-shrink-0 relative flex justify-center items-center">
            {/* Abstract Blob Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#E6EEFF] via-[#F5EFFF] to-[#FFF0E6] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] scale-[1.1] -rotate-3 opacity-80"></div>

            {/* Profile Content */}
            <div className="relative z-10 flex flex-col items-center py-4 w-full">
              {/* Avatar */}
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md mb-2">
                <img
                  src={currentCard.tutorImage}
                  alt={currentCard.tutorName}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Name */}
              <h3 className="font-bold text-[#1f2937] text-[14px] mb-2">
                {currentCard.tutorName}
              </h3>

              {/* Country/Language Tags */}
              <div className="flex gap-1 mb-2">
                <div className="flex items-center gap-1 bg-white px-1.5 py-0.5 rounded text-[9px] font-semibold text-gray-600 shadow-sm border border-gray-50">
                  <span className="text-[10px] leading-none">🇬🇧</span> English
                </div>
                <div className="flex items-center gap-1 bg-white px-1.5 py-0.5 rounded text-[9px] font-semibold text-gray-600 shadow-sm border border-gray-50">
                  <span className="text-[10px] leading-none">🇮🇳</span> India
                </div>
              </div>

              {/* Additional Info */}
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-center gap-1 text-[10px] text-gray-500 font-medium">
                  <Volume2 className="w-2.5 h-2.5" />
                  <span>Speaks English (Native)</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-gray-500 font-medium">
                  <div className="flex items-center gap-0.5 text-gray-700">
                    <Star className="w-2 h-2 fill-current text-gray-800" />
                    <span className="font-bold text-gray-800">{currentCard.rating}</span>
                  </div>
                  <span className="text-gray-300">•</span>
                  <div className="flex items-center gap-0.5">
                    <BookOpen className="w-2.5 h-2.5" />
                    <span>{currentCard.lessons} lessons</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Pagination below the card */}
      <div className="flex justify-end items-center gap-4 mt-6 text-gray-400 text-xs font-semibold pr-2">
        <button 
          onClick={handlePrev}
          className="hover:text-gray-800 transition-colors p-1"
          aria-label="Previous schedule"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <span>{currentIndex + 1} of {SCHEDULES.length}</span>
        <button 
          onClick={handleNext}
          className="hover:text-gray-800 transition-colors p-1"
          aria-label="Next schedule"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
