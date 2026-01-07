import React, { useState } from 'react';
import AppTopBar from "@/components/app-topbar";
import SearchBar from "@/components/search-bar";
import DashboardContent from "@/components/dashboard-content";
import DashboardSidebar from "@/components/dashboard-sidebar";

export default function Index() {
  const [query, setQuery] = useState('');
  const [submittedQueries, setSubmittedQueries] = useState<string[]>([]);
  const [showDashboard, setShowDashboard] = useState(false);

  const handleSubmit = () => {
    if (!query.trim()) return;

    setSubmittedQueries((prev) => [...prev, query]);
    setQuery('');
  };

  const handleAnalyze = () => {
    if (!submittedQueries.length) return;
    setShowDashboard(true);
    setSubmittedQueries([]);
  };

  return (
    <div className="h-screen w-full bg-white flex flex-col">
      <AppTopBar />
      <div className="h-px bg-border-light" />

      <div className="flex justify-center md:justify-start font-bricolage">
        <div className="max-w-[972px] px-8 md:px-50 pt-8 w-full">
          <h1 className="font-semibold text-[57px] leading-[64px] tracking-[-0.25px]" >
            <span className="bg-gradient-to-r from-[var(--gradient-ask-start)] to-[var(--gradient-ask-end)] bg-clip-text text-transparent">
              Ask Stream
            </span>
            <br />
            <span className="text-outline">lorem ipsum</span>
          </h1>
        </div>
      </div>

      <div className="flex justify-center px-4 py-16">
        <div className="max-w-[972px] w-full">
          <SearchBar
            value={query}
            onChange={setQuery}
            onSubmit={handleSubmit}
            onAnalyze={handleAnalyze}
            appendedTexts={submittedQueries}
            showAppend={!showDashboard}
          />
        </div>
      </div>

      {showDashboard && (
        <div className="flex flex-1 overflow-hidden border-t border-border-light">
          <aside className="hidden xl:block w-[280px] border-r border-border-light overflow-y-auto">
            <DashboardSidebar />
          </aside>

          <main className="flex-1 overflow-y-auto px-6 py-8">
            <DashboardContent />
          </main>
        </div>
      )}
    </div>
  );
}

