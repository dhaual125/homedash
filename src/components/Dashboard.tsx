import { Bell, Search, Zap } from "lucide-react";
import HeroBanner from "./HeroBanner";
import StatsCards from "./StatsCards";
import UpcomingSchedule from "./UpcomingSchedule";
import LearningQuest from "./LearningQuest";
import LearningActivity from "./LearningActivity";
import PendingAssignments from "./PendingAssignments";
import ReviewLesson from "./ReviewLesson";
import LearningHoursChart from "./LearningHoursChart";
import TrendingTeachers from "./TrendingTeachers";

export default function Dashboard() {
  return (
    <>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6 mt-4 md:mt-0">
        <h1 className="text-[32px] text-slate-800 tracking-tight font-light">
          Good morning, <span className="font-bold">Varun</span>
        </h1>
        <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          <button className="w-11 h-11 shrink-0 bg-white rounded-full flex items-center justify-center border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] text-slate-500 hover:text-slate-900 transition">
            <Search className="w-4.5 h-4.5" />
          </button>
          <button className="w-11 h-11 shrink-0 bg-white rounded-full flex items-center justify-center border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] text-slate-500 hover:text-slate-900 transition relative">
            <Bell className="w-4.5 h-4.5" />
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 absolute top-3 right-2.5 border-2 border-white shadow-sm"></span>
          </button>
          <div className="flex shrink-0 items-center justify-center gap-2 bg-white px-4 h-11 rounded-full border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] min-w-[70px]">
            <Zap className="w-4 h-4 text-orange-400 fill-orange-400" />
            <span className="font-bold text-slate-800 text-[15px]">0</span>
          </div>
          <button className="bg-white shrink-0 border hover:bg-slate-50 border-slate-200 h-11 px-6 rounded-full font-bold text-[14px] text-slate-800 transition shadow-sm hover:shadow-md">
            Upgrade
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
        
        {/* TOP LEFT (8 Cols) */}
        <div className="col-span-1 lg:col-span-8 flex flex-col gap-7">
          <HeroBanner />
          <StatsCards />
          <UpcomingSchedule />
        </div>

        {/* TOP RIGHT (4 Cols) */}
        <div className="col-span-1 lg:col-span-4 flex flex-col gap-7">
          <LearningQuest />
          <LearningActivity />
        </div>

        {/* BOTTOM LEFT (5 Cols) */}
        <div className="col-span-1 lg:col-span-5 flex flex-col gap-7">
          <PendingAssignments />
          <ReviewLesson />
        </div>

        {/* BOTTOM RIGHT (7 Cols) */}
        <div className="col-span-1 lg:col-span-7 flex flex-col gap-7">
          <LearningHoursChart />
          <TrendingTeachers />
        </div>

      </div>
    </>
  );
}