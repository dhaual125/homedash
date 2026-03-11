import { Laptop, Clock, CalendarDays, ArrowUpRight } from "lucide-react";

export default function StatsCards() {
  const stats = [
    { label: "Classes attended", value: "16", meta: "4 this week", metaColor: "text-emerald-500", icon: Laptop },
    { label: "Total learning time", value: "24h", meta: "3.5h this week", metaColor: "text-emerald-500", icon: Clock },
    { label: "Assignment done", value: "3", meta: "2 pending", metaColor: "text-red-500", icon: CalendarDays },
  ];

  return (
    <div 
      className="bg-white rounded-3xl p-6 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex items-center justify-between"
      style={{ width: '735px', height: '82px' }}
    >
      {stats.map((stat, idx) => (
        <div key={idx} className="flex-1 flex gap-4 items-center px-4 first:pl-0 last:pr-0 border-r border-slate-100 last:border-0">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center shrink-0">
            <stat.icon className="w-5 h-5 text-slate-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
            <div className="flex items-baseline gap-3">
              <h3 className="text-2xl font-bold text-slate-800">{stat.value}</h3>
              <span className={`text-xs font-semibold flex items-center gap-0.5 ${stat.metaColor}`}>
                {stat.metaColor.includes('emerald') && <ArrowUpRight className="w-3 h-3" />}
                {stat.meta}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
