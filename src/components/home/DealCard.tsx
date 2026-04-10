import React from 'react';
import { Plane, CalendarDays, CheckCircle2, XCircle, AlertTriangle, BellPlus } from 'lucide-react';
import { FlightDeal, AIInsight } from '../../data/mockData';

interface DealCardProps {
  deal: FlightDeal;
  onClick: (deal: FlightDeal) => void;
  onSubscribe?: (deal: FlightDeal, e: React.MouseEvent) => void;
}

export default function DealCard({ deal, onClick, onSubscribe }: DealCardProps) {
  const getInsightIcon = (type: AIInsight['type']) => {
    switch (type) {
      case 'positive':
        return <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />;
      case 'negative':
        return <XCircle className="w-3.5 h-3.5 text-rose-500" />;
      case 'warning':
        return <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />;
    }
  };

  const getInsightStyle = (type: AIInsight['type']) => {
    switch (type) {
      case 'positive':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'negative':
        return 'bg-rose-50 text-rose-700 border-rose-100';
      case 'warning':
        return 'bg-amber-50 text-amber-700 border-amber-100';
    }
  };

  const discount = Math.round(((deal.originalPrice - deal.price) / deal.originalPrice) * 100);

  return (
    <div 
      className="group flex flex-col bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1"
      onClick={() => onClick(deal)}
    >
      {/* Cover Image */}
      <div className="relative h-48 w-full overflow-hidden">
        <img 
          src={deal.coverImage} 
          alt={`${deal.origin} to ${deal.destination}`} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
          <div className="text-white">
            <h3 className="text-xl font-bold tracking-tight drop-shadow-md flex items-center gap-2">
              {deal.origin} <Plane className="w-4 h-4 text-white/80" /> {deal.destination}
            </h3>
            <div className="flex items-center gap-1.5 text-white/90 text-sm mt-1 font-medium">
              <CalendarDays className="w-4 h-4" />
              <span>{deal.dateRange}</span>
            </div>
          </div>
        </div>
        
        {/* Top Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          {deal.tags.map((tag, idx) => (
            <span key={idx} className="px-2.5 py-1 bg-black/40 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-white/20">
              {tag}
            </span>
          ))}
        </div>

        {/* Quick Subscribe Button */}
        {onSubscribe && (
          <button 
            onClick={(e) => onSubscribe(deal, e)}
            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/90 backdrop-blur-md text-white hover:text-blue-600 rounded-full transition-all duration-300 opacity-0 group-hover:opacity-100 shadow-sm"
            title="盯盘此航线"
          >
            <BellPlus className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Airline & Price */}
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <img src={deal.airlineLogo} alt={deal.airline} className="w-6 h-6 rounded-full bg-slate-100 border border-slate-200" />
            <span className="text-sm font-medium text-slate-600">{deal.airline}</span>
          </div>
          <div className="text-right">
            <div className="flex items-baseline gap-1 text-rose-500">
              <span className="text-sm font-bold">¥</span>
              <span className="text-2xl font-extrabold leading-none">{deal.price}</span>
            </div>
            <div className="flex items-center justify-end gap-1.5 text-xs text-slate-400 mt-1">
              <span className="line-through">¥{deal.originalPrice}</span>
              <span className="text-rose-500 font-semibold bg-rose-50 px-1.5 py-0.5 rounded">省 {discount}%</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-slate-100 mb-4"></div>

        {/* AI Insights Tags */}
        <div className="flex-1">
          <div className="text-xs font-semibold text-slate-400 mb-2 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
            AI 排雷速览
          </div>
          <div className="flex flex-wrap gap-2">
            {deal.aiInsights.map((insight, idx) => (
              <div 
                key={idx} 
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${getInsightStyle(insight.type)}`}
              >
                {getInsightIcon(insight.type)}
                <span>{insight.text.replace(/^[✅❌⚠️]\s*/, '')}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
