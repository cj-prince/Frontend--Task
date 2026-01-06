"use client";
import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function DashboardSidebar() {
  const [isNovemberOpen, setIsNovemberOpen] = useState(true);

  return (
    <div className="w-[288px] sticky top-0 flex flex-col flex-shrink-0 border-r border-border-light bg-white shadow-[0_1px_4px_0_rgba(79,86,107,0.08)]">
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="flex flex-col items-start gap-1 p-1 pb-6">
          <div className="flex items-center gap-4 self-stretch p-2">
            <span className="text-slate-400 font-medium text-sm uppercase tracking-wider">
              Bookmarks
            </span>
          </div>

          <div className="flex flex-col items-start w-full px-1">
            <div className="flex items-center gap-2.5 w-full px-3 py-3 rounded bg-indigo-50/50">
              <span className="flex-1 text-indigo-600 text-[15px] leading-tight truncate">
                Why is sentiment dropping this week?
              </span>
            </div>
            <div className="flex items-start gap-2.5 w-full px-3 py-3">
              <span className="flex-1 text-slate-600 text-[15px] leading-tight truncate">
                What do people dislike about Premium?
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start gap-1 p-1 pt-4">
          <div className="flex items-center gap-4 self-stretch p-2">
            <span className="text-slate-400 font-medium text-sm uppercase tracking-wider">
              History
            </span>
          </div>

          <div className="flex justify-between items-center w-full p-3 cursor-pointer hover:bg-gray-50 rounded">
             <span className="text-slate-700 font-medium text-[15px]">Today</span>
             <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>

          <div className="flex justify-between items-center w-full p-3 cursor-pointer hover:bg-gray-50 rounded">
             <span className="text-slate-700 font-medium text-[15px]">Last 7 days</span>
             <ChevronDown className="w-4 h-4 text-slate-400" />
          </div>

          <div 
            className="flex justify-between items-center w-full p-3 cursor-pointer hover:bg-gray-50 rounded"
            onClick={() => setIsNovemberOpen(!isNovemberOpen)}
          >
            <span className="text-slate-700 font-medium text-[15px]">November</span>
            {isNovemberOpen ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </div>

          {isNovemberOpen && (
            <div className="flex flex-col items-start w-full animate-in fade-in slide-in-from-top-1 duration-200">
              <div className="flex items-start gap-2.5 w-full px-6 py-3 hover:text-indigo-600 cursor-pointer">
                <span className="flex-1 text-slate-500 text-[14px] leading-tight">
                  Why is sentiment dropping this week?
                </span>
              </div>
              <div className="flex items-start gap-2.5 w-full px-6 py-3 hover:text-indigo-600 cursor-pointer">
                <span className="flex-1 text-slate-500 text-[14px] leading-tight">
                  Why is sentiment dropping this week?
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-auto flex items-center gap-1.5 self-stretch px-4 pt-32 py-6 border-t border-gray-50">
        <div className="flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-50 border border-indigo-100">
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M5 10C5 8.61111 5.48611 7.43056 6.45833 6.45833C7.43056 5.48611 8.61111 5 10 5C8.61111 5 7.43056 4.51389 6.45833 3.54167C5.48611 2.56944 5 1.38889 5 0C5 1.38889 4.51389 2.56944 3.54167 3.54167C2.56944 4.51389 1.38889 5 0 5C1.38889 5 2.56944 5.48611 3.54167 6.45833C4.51389 7.43056 5 8.61111 5 10Z" fill="#625AFA" />
          </svg>
          <span className="text-indigo-600 font-semibold text-[10px] uppercase">Beta</span>
        </div>
        <span className="text-slate-400 font-medium text-sm">Knowledge Base</span>
      </div>
    </div>
  );
}