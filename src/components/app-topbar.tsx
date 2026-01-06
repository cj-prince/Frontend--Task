import { ChevronDown } from "lucide-react";

export default function AppTopBar() {
  return (
    <header className="h-[70px] border-b border-border-light bg-white flex items-center">
      <div className="flex-1 flex items-center justify-between px-3">
        <button className="flex items-center gap-2 h-8 px-2 rounded-lg hover:bg-gray-50 transition-colors">
          <span className="font-medium text-sidebar-primary-foreground leading-6 tracking-[0.15px]">
            Ask Stream
          </span>
          <ChevronDown className="w-[18px] h-[18px] text-sidebar-primary-foreground" />
        </button>

        <button className="flex items-center h-8 px-2 rounded-lg hover:bg-gray-50 transition-colors">
          <span className="font-medium text-sidebar-primary-foreground leading-6 tracking-[0.15px]">
            Show History
          </span>
        </button>
      </div>
    </header>
  );
}