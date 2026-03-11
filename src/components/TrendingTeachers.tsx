import { TrendingUp, Star } from "lucide-react";

export default function TrendingTeachers() {
  const data = [
    { name: "Aarav Mehta", sub: "JEE Mathematics", rating: 4.6, desc: "338", rate: "₹539", trend: "28 classes" },
    { name: "Dr. Kavya Sharma", sub: "NEET Biology", rating: 4.5, desc: "566", rate: "₹689", trend: "21 classes" },
    { name: "Sneha Iyer", sub: "IELTS Speaking & Writing", rating: 4.2, desc: "455", rate: "₹799", trend: "20 classes" },
    { name: "Aditya Kulkarni", sub: "Python for beginners", rating: 4.6, desc: "265", rate: "₹899", trend: "20 classes" },
  ];

  return (
    <div 
      className="bg-white rounded-3xl p-6 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] h-full overflow-hidden flex flex-col"
      style={{ width: '539px', height: '355px' }}
    >
      <h3 className="text-[17px] font-bold text-slate-900 mb-6 flex items-center gap-2 px-1">
        <TrendingUp className="w-5 h-5 text-slate-500" /> Trending Teachers
      </h3>
      
      <div className="overflow-x-auto flex-1 custom-scrollbar">
        <table className="w-full text-[13px] text-left min-w-[600px]">
          <thead className="text-[11px] text-slate-400 uppercase tracking-widest border-b border-slate-100/60 pb-2">
            <tr>
              <th className="pb-4 pt-1 font-bold pl-1">Teachers &nbsp;<span>↕</span></th>
              <th className="pb-4 pt-1 font-bold">Rating &nbsp;<span>↕</span></th>
              <th className="pb-4 pt-1 font-bold">Lessons &nbsp;<span>↕</span></th>
              <th className="pb-4 pt-1 font-bold">Rate &nbsp;<span>↕</span></th>
              <th className="pb-4 pt-1 font-bold">Trend &nbsp;<span>↕</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50/80">
            {data.map((row, i) => (
              <tr key={i} className="hover:bg-slate-50/50 transition">
                <td className="py-4 pl-1 flex gap-3 items-center">
                  <div className="w-[38px] h-[38px] rounded-full overflow-hidden flex-shrink-0 shadow-sm border border-slate-100">
                    <img src={`https://i.pravatar.cc/150?img=${i+20}`} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div>
                    <p className="font-bold text-[14px] text-slate-800 tracking-tight">{row.name}</p>
                    <p className="text-[12px] text-slate-500 font-medium">{row.sub}</p>
                  </div>
                </td>
                <td className="py-4 font-bold text-slate-800">
                  <div className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 flex-wrap w-fit rounded-lg border border-slate-100">
                     {row.rating} <Star className="w-3.5 h-3.5 fill-slate-800 text-slate-800" />
                  </div>
                </td>
                <td className="py-4 text-slate-600 font-semibold">{row.desc}</td>
                <td className="py-4 text-slate-800 font-bold tracking-tight">{row.rate}</td>
                <td className="py-4 font-bold text-emerald-600">
                  <div className="flex items-center gap-1.5 text-xs">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-500" /> {row.trend}
                  </div>
                  <div className="text-[10px] text-slate-400 ml-5 font-medium mt-0.5">this week</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
