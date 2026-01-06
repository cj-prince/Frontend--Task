import Image from "next/image";
import { ChevronDown } from "lucide-react";

type DataSourceItem = { id: number; author: string; date: string; text: string };

export function DataSourceList({ items }: { items?: DataSourceItem[] }) {
  return (
    <div className="p-6 bg-white h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-base font-semibold text-slate-400 tracking-tight">
          Data Source
        </h3>
        <button className="flex items-center gap-1 text-sm text-slate-500 hover:text-indigo-600 transition-colors">
          All
          <ChevronDown size={14} />
        </button>
      </div>

      <div className="space-y-8">
        {(items || []).map((item) => (
          <div key={item.id} className="group">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-bold text-slate-800">
                {item.author}
              </span>
              
              <div className="flex items-center gap-2">
                <span className="text-[13px] text-slate-400">
                  {item.date}
                </span>
                <div className="relative w-5 h-5 opacity-80 group-hover:opacity-100 transition-opacity">
                  <Image 
                    src="/icons/Page.png" 
                    alt="Source Icon" 
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
            
            <p className="text-sm leading-relaxed text-slate-500 line-clamp-2">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}