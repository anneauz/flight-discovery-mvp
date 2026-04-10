import React, { useState } from 'react';
import { themes, deals, FlightDeal } from '../data/mockData';
import DealCard from '../components/home/DealCard';
import DealDetailModal from '../components/shared/DealDetailModal';
import { Sparkles, Map } from 'lucide-react';
import { AlertData } from '../App';

interface InspireProps {
  onOpenCreateAlert: (data?: AlertData) => void;
}

export default function Inspire({ onOpenCreateAlert }: InspireProps) {
  const [activeThemeId, setActiveThemeId] = useState<string>(themes[0].id);
  const [selectedDeal, setSelectedDeal] = useState<FlightDeal | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const activeTheme = themes.find(t => t.id === activeThemeId);
  const filteredDeals = deals.filter(deal => deal.theme === activeThemeId);

  const handleCardClick = (deal: FlightDeal) => {
    setSelectedDeal(deal);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedDeal(null), 200);
  };

  const handleSubscribe = (deal: FlightDeal, e: React.MouseEvent) => {
    e.stopPropagation();
    onOpenCreateAlert({
      origin: deal.origin.split(' ')[0],
      destination: deal.destination.split(' ')[0],
      targetPrice: deal.price
    });
  };

  return (
    <div className="w-full flex-1 flex flex-col bg-slate-50 pb-20">
      {/* Hero Banner for Inspire */}
      <div className="relative h-72 md:h-96 w-full overflow-hidden">
        <img 
          src={activeTheme?.image} 
          alt={activeTheme?.name} 
          className="w-full h-full object-cover transition-transform duration-1000 ease-out transform scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <div className="bg-white/20 backdrop-blur-md p-3 rounded-2xl mb-4 shadow-lg border border-white/10">
            <Map className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight drop-shadow-lg mb-4">
            没有目的地，<span className="text-blue-400">只有出发的理由</span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl font-medium drop-shadow-md">
            点击下方主题，探索 AI 为您定制的飞行灵感
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-10 relative z-10">
        
        {/* Theme Tabs */}
        <div className="bg-white rounded-2xl shadow-xl p-2 flex flex-wrap md:flex-nowrap gap-2 justify-center border border-slate-100 backdrop-blur-xl bg-white/90">
          {themes.map(theme => (
            <button
              key={theme.id}
              onClick={() => setActiveThemeId(theme.id)}
              className={`flex-1 min-w-[140px] px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 flex flex-col items-center gap-1 ${
                activeThemeId === theme.id 
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200 transform -translate-y-1' 
                  : 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span className="text-lg mb-0.5">{theme.name.split(' ')[0]}</span>
              <span>{theme.name.split(' ')[1]}</span>
            </button>
          ))}
        </div>

        {/* Theme Description */}
        <div className="text-center mt-12 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-3 flex items-center justify-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-400" />
            {activeTheme?.name}
          </h2>
          <p className="text-lg text-slate-500 font-medium max-w-2xl mx-auto">
            {activeTheme?.description}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in zoom-in-95 duration-500">
          {filteredDeals.length > 0 ? (
            filteredDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} onClick={handleCardClick} onSubscribe={handleSubscribe} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center flex flex-col items-center bg-white rounded-3xl border border-slate-100 shadow-sm">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <Map className="w-10 h-10 text-slate-300" />
              </div>
              <h3 className="text-xl font-bold text-slate-700 mb-2">当前主题下暂无推荐</h3>
              <p className="text-slate-500">AI 正在努力为您寻找更多灵感，稍后再来看看吧</p>
            </div>
          )}
        </div>
      </div>

      {/* Deal Detail Modal */}
      <DealDetailModal 
        deal={selectedDeal} 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
      />
    </div>
  );
}