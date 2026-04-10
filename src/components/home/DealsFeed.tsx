import React, { useState } from 'react';
import DealCard from './DealCard';
import DealDetailModal from '../shared/DealDetailModal';
import { deals, FlightDeal } from '../../data/mockData';
import { Sparkles, TrendingUp, Clock, Filter, ChevronDown, Check, Frown, BellRing } from 'lucide-react';
import { SearchParams } from './HeroSection';
import { AlertData } from '../../App';

interface DealsFeedProps {
  searchParams: SearchParams;
  onClearSearch: () => void;
  onOpenCreateAlert: (data?: AlertData) => void;
}

export default function DealsFeed({ searchParams, onClearSearch, onOpenCreateAlert }: DealsFeedProps) {
  const [activeTab, setActiveTab] = useState<'recommended' | 'latest' | 'price'>('recommended');
  const [selectedDeal, setSelectedDeal] = useState<FlightDeal | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  
  // Mock filter states
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(5000);

  const airlinesList = ['春秋航空', '南方航空', '亚洲航空', '中国国际航空', '东方航空'];

  const hasActiveFilters = selectedAirlines.length > 0 || maxPrice < 5000;
  const hasActiveSearch = searchParams.origin || searchParams.destination || searchParams.budget;

  const handleCardClick = (deal: FlightDeal) => {
    setSelectedDeal(deal);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedDeal(null), 200);
  };

  const toggleAirline = (airline: string) => {
    setSelectedAirlines(prev => 
      prev.includes(airline) ? prev.filter(a => a !== airline) : [...prev, airline]
    );
  };

  // Apply all filtering logic (Search Bar + Sidebar filters)
  const filteredDeals = deals.filter(deal => {
    // 1. Search Params Filter
    if (searchParams.origin && !deal.origin.includes(searchParams.origin)) return false;
    if (searchParams.destination && !deal.destination.includes(searchParams.destination)) return false;
    if (searchParams.budget) {
      const budgetNum = parseInt(searchParams.budget, 10);
      if (!isNaN(budgetNum) && deal.price > budgetNum) return false;
    }

    // 2. Extra Filters (Airlines, Max Price slider)
    if (selectedAirlines.length > 0 && !selectedAirlines.includes(deal.airline)) {
      return false;
    }
    if (deal.price > maxPrice) {
      return false;
    }
    
    return true;
  });

  const handleSubscribe = (deal: FlightDeal, e: React.MouseEvent) => {
    e.stopPropagation();
    onOpenCreateAlert({
      origin: deal.origin.split(' ')[0], // Extract city name from e.g., "上海 (PVG)"
      destination: deal.destination.split(' ')[0],
      targetPrice: deal.price
    });
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto">
      {/* Feed Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-amber-400" />
            为您甄选的羊毛航班
          </h2>
          <p className="text-slate-500 mt-2">
            AI 已过滤掉隐形消费陷阱，闭眼买不吃亏。
          </p>
        </div>

        {/* Filters / Tabs */}
        <div className="flex items-center gap-2 bg-slate-100/50 p-1.5 rounded-xl border border-slate-200/60">
          <button 
            onClick={() => setActiveTab('recommended')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'recommended' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            AI 推荐
          </button>
          <button 
            onClick={() => setActiveTab('latest')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              activeTab === 'latest' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50'
            }`}
          >
            <Clock className="w-4 h-4" />
            最新发现
          </button>
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold transition-all ml-2 relative ${
              showFilters 
                ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                : hasActiveFilters 
                  ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-200/50 border border-transparent'
            }`}
          >
            {hasActiveFilters && !showFilters && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
            )}
            <Filter className="w-4 h-4" />
            更多筛选
            <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {/* Expandable Filter Panel */}
      {showFilters && (
        <div className="mb-8 p-6 bg-white rounded-2xl border border-slate-200 shadow-sm animate-in slide-in-from-top-2 fade-in duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Airline Filter */}
            <div>
              <h4 className="text-sm font-bold text-slate-700 mb-3">航司偏好</h4>
              <div className="flex flex-wrap gap-2">
                {airlinesList.map(airline => (
                  <button
                    key={airline}
                    onClick={() => toggleAirline(airline)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors flex items-center gap-1.5 ${
                      selectedAirlines.includes(airline)
                        ? 'bg-blue-50 border-blue-200 text-blue-700'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {selectedAirlines.includes(airline) && <Check className="w-3.5 h-3.5" />}
                    {airline}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <div className="flex justify-between items-end mb-3">
                <h4 className="text-sm font-bold text-slate-700">最高预算</h4>
                <span className="text-sm font-semibold text-blue-600">¥ {maxPrice}</span>
              </div>
              <input 
                type="range" 
                min="500" 
                max="5000" 
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-2 font-medium">
                <span>¥500</span>
                <span>¥5000+</span>
              </div>
            </div>
          </div>
          
          <div className="mt-6 flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button 
              onClick={() => { setSelectedAirlines([]); setMaxPrice(5000); }}
              className="px-4 py-2 text-sm font-medium text-slate-500 hover:text-slate-700 transition-colors"
            >
              重置条件
            </button>
            <button 
              onClick={() => setShowFilters(false)}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-sm shadow-blue-200 transition-colors"
            >
              查看 {filteredDeals.length} 个结果
            </button>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDeals.length > 0 ? (
          filteredDeals.map((deal) => (
            <DealCard key={deal.id} deal={deal} onClick={handleCardClick} onSubscribe={handleSubscribe} />
          ))
        ) : (
          <div className="col-span-full py-16 px-4 text-center flex flex-col items-center bg-white rounded-3xl border border-slate-100 shadow-sm">
            <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
              <Frown className="w-12 h-12 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">哎呀，没找到符合条件的特价机票</h3>
            <p className="text-slate-500 text-base mb-8 max-w-md">
              换个目的地试试吧～ 或者稍微放宽一下预算限制，可能会有意想不到的惊喜哦！
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {hasActiveSearch && (
                <button 
                  onClick={onClearSearch}
                  className="px-6 py-2.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 shadow-md shadow-blue-200 transition-colors"
                >
                  清空顶部搜索词
                </button>
              )}
              {hasActiveFilters && (
                <button 
                  onClick={() => { setSelectedAirlines([]); setMaxPrice(5000); }}
                  className="px-6 py-2.5 border-2 border-slate-200 text-slate-600 font-semibold rounded-xl hover:border-slate-300 hover:bg-slate-50 transition-colors"
                >
                  清除航司/预算筛选
                </button>
              )}
              <button 
                onClick={() => onOpenCreateAlert()}
                className="px-6 py-2.5 bg-slate-900 text-white font-semibold rounded-xl hover:bg-black shadow-md shadow-slate-200 transition-colors flex items-center gap-2"
              >
                <BellRing className="w-4 h-4" />
                新建盯盘任务
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Load More */}
      {filteredDeals.length > 0 && (
        <div className="mt-12 text-center">
          <button className="bg-white border-2 border-slate-200 text-slate-600 hover:border-blue-600 hover:text-blue-600 px-8 py-3 rounded-xl font-semibold transition-colors duration-200 shadow-sm">
            加载更多羊毛航班
          </button>
        </div>
      )}

      {/* Deal Detail Modal */}
      <DealDetailModal 
        deal={selectedDeal} 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
      />
    </div>
  );
}