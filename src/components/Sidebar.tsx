import { Home, Calendar, Map, Clock, FileText, MessageSquare, Users, CreditCard, Star } from "lucide-react";
import Image from "next/image";

export default function Sidebar() {
  const sections = [
    {
      title: "MAIN",
      items: [
        { name: "Home", icon: Home, active: true },
        { name: "My Schedule", icon: Calendar },
        { name: "Learning Roadmap", icon: Map },
      ],
    },
    {
      title: "LEARNING",
      items: [
        { name: "Session History", icon: Clock },
        { name: "Assignment", icon: FileText },
        { name: "Chat with Tutor", icon: MessageSquare },
      ],
    },
    {
      title: "COMMUNITY",
      items: [{ name: "Community", icon: Users }],
    },
    {
      title: "ACCOUNT",
      items: [
        { name: "Payments", icon: CreditCard },
        { name: "Ratings & Feedback", icon: Star },
      ],
    },
  ];

  return (
    <div className="bg-[#212B36] text-white fixed left-0 top-0 flex flex-col z-50 hidden lg:flex" style={{width: '267px', height: '1702px'}}>
      <div className="p-6">
        <div className="bg-white rounded px-4 py-2 w-max text-[#f28546] font-bold text-xl tracking-tight relative">
          HOMEGURU<span className="text-xs absolute -right-2 top-0 align-top leading-none text-slate-400">®</span>
        </div>
      </div>

      <div className="flex-1 px-4 space-y-6 mt-2 overflow-y-auto" style={{height: 'calc(1702px - 160px)'}}>
        {sections.map((sec, i) => (
          <div key={i}>
            <p className="text-xs font-semibold text-slate-400 mb-3 px-4">{sec.title}</p>
            <div className="space-y-1">
              {sec.items.map((item, j) => (
                <button
                  key={j}
                  className={`w-full flex items-center gap-3 px-4 py-2 rounded-xl transition-all ${
                    item.active ? "bg-[#2E3A4A] text-white" : "text-slate-300 hover:bg-[#2A344A]"
                  }`}
                >
                  <item.icon className="w-5 h-5 opacity-80" />
                  <span className="font-medium text-sm">{item.name}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 bg-[#212B36]" style={{height: '80px'}}>
        <div className="bg-[#2E3A4A] p-3 rounded-2xl flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-indigo-500 overflow-hidden shrink-0">
            <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold truncate text-white">Varun kumar</p>
            <p className="text-xs text-slate-400">Advanced Tier</p>
          </div>
        </div>
      </div>
    </div>
  );
}
