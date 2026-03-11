export default function PendingAssignments() {
  const list = [
    { title: "Spanish Essay", name: "Ms. Priya Kapoor", tag: "Due tomorrow", tagColor: "bg-red-50 text-red-500 border-red-100" },
    { title: "Laws of Motion", name: "Ms. Priya Kapoor", tag: "4 days 34h left", tagColor: "bg-orange-50 text-orange-600 border-orange-100" },
  ];

  return (
    <div 
      className="bg-white rounded-3xl p-6 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col"
      style={{ width: '503px', height: '286px' }}
    >
      <h3 className="text-[17px] font-bold text-slate-900 mb-6 flex items-center gap-2">
        <svg className="w-5 h-5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        Pending Assignments
      </h3>
      
      <div className="space-y-4 flex-1">
        {list.map((item, i) => (
          <div key={i} className="flex justify-between items-center pb-4 border-b border-slate-100/60 last:border-0 last:pb-0">
            <div className="flex gap-4 items-center">
              <div className="w-[42px] h-[42px] bg-indigo-50/80 rounded-xl flex items-center justify-center text-indigo-500 font-bold shrink-0 shadow-sm border border-indigo-100/50">
                📄
              </div>
              <div>
                <h4 className="font-bold text-[15px] text-slate-800 flex items-center gap-3">
                  {item.title}
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded border ${item.tagColor}`}>{item.tag}</span>
                </h4>
                <p className="text-sm text-slate-500 mt-0.5 font-medium">{item.name}</p>
              </div>
            </div>
            <button className="border border-slate-200 bg-white text-slate-700 px-5 py-1.5 rounded-full text-sm font-semibold hover:bg-slate-50 hover:shadow-sm transition">
              View
            </button>
          </div>
        ))}
      </div>
      
      <div className="flex justify-between items-center text-xs font-semibold text-slate-400 mt-6 pt-4 border-t border-slate-50">
         <span>Showing <strong className="text-slate-800">1</strong> of 3</span>
         <div className="flex gap-4">
            <button className="hover:text-slate-800 transition">&lt; Previous</button>
            <button className="text-slate-800 font-bold transition">Next &gt;</button>
         </div>
      </div>
    </div>
  );
}
