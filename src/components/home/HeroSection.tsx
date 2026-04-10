import React, { useState, useEffect } from 'react';
import { Search, MapPin, PlaneTakeoff, Wallet } from 'lucide-react';

export interface SearchParams {
  origin: string;
  destination: string;
  budget: string;
}

interface HeroSectionProps {
  onSearch: (params: SearchParams) => void;
  searchParams: SearchParams;
}

export default function HeroSection({ onSearch, searchParams }: HeroSectionProps) {
  const [origin, setOrigin] = useState(searchParams.origin);
  const [destination, setDestination] = useState(searchParams.destination);
  const [budget, setBudget] = useState(searchParams.budget);

  // Sync state when cleared from outside
  useEffect(() => {
    setOrigin(searchParams.origin);
    setDestination(searchParams.destination);
    setBudget(searchParams.budget);
  }, [searchParams]);

  const handleSearch = () => {
    onSearch({ origin, destination, budget });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 py-20 px-4 sm:px-6 lg:px-8 overflow-hidden rounded-3xl mx-4 sm:mx-6 lg:mx-auto lg:max-w-7xl mt-6">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-blue-100 opacity-50 blur-3xl mix-blend-multiply"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-indigo-100 opacity-50 blur-3xl mix-blend-multiply"></div>
      
      <div className="relative max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
          不用做攻略，<span className="text-blue-600">哪里便宜去哪里</span>
        </h1>
        <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
          AI 实时监控全网航司特价、尾单、会员日大促。用大白话帮你排雷，闭眼买不吃亏。
        </p>

        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-xl p-2 md:p-4 max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-4 relative z-10 border border-slate-100">
          
          <div className="flex-1 flex items-center gap-3 px-4 py-3 md:py-2 w-full md:w-auto border-b md:border-b-0 md:border-r border-slate-100">
            <MapPin className="w-5 h-5 text-slate-400 flex-shrink-0" />
            <div className="flex flex-col text-left w-full">
              <span className="text-xs text-slate-400 font-medium">出发地</span>
              <input 
                type="text" 
                placeholder="例如：上海" 
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full bg-transparent outline-none text-slate-700 font-medium placeholder:text-slate-300 focus:ring-0 p-0"
              />
            </div>
          </div>

          <div className="flex-1 flex items-center gap-3 px-4 py-3 md:py-2 w-full md:w-auto border-b md:border-b-0 md:border-r border-slate-100">
            <PlaneTakeoff className="w-5 h-5 text-slate-400 flex-shrink-0" />
            <div className="flex flex-col text-left w-full">
              <span className="text-xs text-slate-400 font-medium">目的地</span>
              <input 
                type="text" 
                placeholder="不限目的地" 
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full bg-transparent outline-none text-slate-700 font-medium placeholder:text-slate-300 focus:ring-0 p-0"
              />
            </div>
          </div>

          <div className="flex-1 flex items-center gap-3 px-4 py-3 md:py-2 w-full md:w-auto">
            <Wallet className="w-5 h-5 text-slate-400 flex-shrink-0" />
            <div className="flex flex-col text-left w-full">
              <span className="text-xs text-slate-400 font-medium">预算上限 (¥)</span>
              <input 
                type="number" 
                placeholder="如：1000" 
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full bg-transparent outline-none text-slate-700 font-medium placeholder:text-slate-300 focus:ring-0 p-0"
              />
            </div>
          </div>

          <button 
            onClick={handleSearch}
            className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8 py-4 md:py-3 font-semibold transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
          >
            <Search className="w-5 h-5" />
            <span>探索特价</span>
          </button>

        </div>
        
        {/* Hot searches */}
        <div className="mt-6 flex flex-wrap justify-center gap-2 text-sm text-slate-500">
          <span>大家都在搜：</span>
          <button onClick={() => onSearch({origin: '', destination: '', budget: '1000'})} className="hover:text-blue-600 transition-colors">千元内好价</button>
          <span className="text-slate-300">|</span>
          <button onClick={() => onSearch({origin: '', destination: '普吉岛', budget: ''})} className="hover:text-blue-600 transition-colors">免签海岛</button>
          <span className="text-slate-300">|</span>
          <button onClick={() => onSearch({origin: '', destination: '大阪', budget: ''})} className="hover:text-blue-600 transition-colors">日本游</button>
        </div>
      </div>
    </div>
  );
}