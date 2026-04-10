import React, { useEffect } from 'react';
import { X, Plane, CalendarDays, CheckCircle2, XCircle, AlertTriangle, ShieldAlert, Sparkles, ExternalLink, Info } from 'lucide-react';
import { FlightDeal, AIInsight } from '../../data/mockData';

interface DealDetailModalProps {
  deal: FlightDeal | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function DealDetailModal({ deal, isOpen, onClose }: DealDetailModalProps) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen || !deal) return null;

  const discount = Math.round(((deal.originalPrice - deal.price) / deal.originalPrice) * 100);

  const getInsightIcon = (type: AIInsight['type']) => {
    switch (type) {
      case 'positive':
        return <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />;
      case 'negative':
        return <XCircle className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col transform transition-all animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header / Cover */}
        <div className="relative h-48 sm:h-64 flex-shrink-0">
          <img 
            src={deal.coverImage} 
            alt={`${deal.origin} to ${deal.destination}`} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 backdrop-blur-md text-white rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-end">
            <div className="text-white">
              <div className="flex items-center gap-2 mb-2">
                <img src={deal.airlineLogo} alt={deal.airline} className="w-6 h-6 rounded-full bg-white p-0.5" />
                <span className="text-sm font-medium text-white/90">{deal.airline}</span>
                <span className="px-2 py-0.5 bg-white/20 backdrop-blur-md rounded text-xs font-medium ml-2">
                  {deal.theme}
                </span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight flex items-center gap-3">
                {deal.origin} <Plane className="w-6 h-6 text-white/70" /> {deal.destination}
              </h2>
            </div>
            
            <div className="text-right bg-black/30 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10">
              <div className="text-white/80 text-sm line-through mb-0.5">¥{deal.originalPrice}</div>
              <div className="flex items-baseline gap-1 text-white">
                <span className="text-lg font-bold">¥</span>
                <span className="text-4xl font-black leading-none text-amber-400">{deal.price}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column: AI Summary & Rules */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* AI Mine Sweeping Core Component */}
              <div className="bg-white rounded-2xl p-6 border border-blue-100 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-10"></div>
                
                <div className="flex items-center gap-2 mb-4">
                  <div className="bg-blue-100 p-2 rounded-lg">
                    <Sparkles className="w-5 h-5 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">AI 购票排雷</h3>
                  <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-md ml-auto border border-blue-100">
                    大白话翻译
                  </span>
                </div>
                
                <p className="text-slate-700 font-medium mb-6 text-lg leading-relaxed">
                  "{deal.aiMineSweeping.summary}"
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-emerald-50/50 rounded-xl p-4 border border-emerald-100/50">
                    <div className="text-emerald-800 font-bold mb-3 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" /> 值得买的理由
                    </div>
                    <ul className="space-y-2">
                      {deal.aiMineSweeping.pros.map((pro, idx) => (
                        <li key={idx} className="text-sm text-emerald-700 flex items-start gap-2">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-emerald-400 flex-shrink-0"></span>
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-rose-50/50 rounded-xl p-4 border border-rose-100/50">
                    <div className="text-rose-800 font-bold mb-3 flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4" /> 注意这些坑
                    </div>
                    <ul className="space-y-2">
                      {deal.aiMineSweeping.cons.map((con, idx) => (
                        <li key={idx} className="text-sm text-rose-700 flex items-start gap-2">
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-rose-400 flex-shrink-0"></span>
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Complex Rules Raw Translation */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Info className="w-5 h-5 text-slate-400" />
                  航司详细规则
                </h3>
                <div className="space-y-4">
                  <div className="flex gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="w-20 flex-shrink-0 text-sm font-semibold text-slate-500">行李额度</div>
                    <div className="text-sm text-slate-700">{deal.complexRules.baggage}</div>
                  </div>
                  <div className="flex gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors border-t border-slate-100">
                    <div className="w-20 flex-shrink-0 text-sm font-semibold text-slate-500">退改政策</div>
                    <div className="text-sm text-slate-700">{deal.complexRules.refund}</div>
                  </div>
                  <div className="flex gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors border-t border-slate-100">
                    <div className="w-20 flex-shrink-0 text-sm font-semibold text-slate-500">购买限制</div>
                    <div className="text-sm text-slate-700">{deal.complexRules.eligibility}</div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Booking Info & Calendar */}
            <div className="space-y-6">
              
              {/* Price Calendar (Mock) */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-slate-900 flex items-center gap-2">
                    <CalendarDays className="w-5 h-5 text-blue-500" />
                    价格日历
                  </h3>
                  <span className="text-xs text-slate-500">{deal.dateRange}</span>
                </div>
                
                {/* Mock Calendar Grid */}
                <div className="grid grid-cols-7 gap-1 text-center text-xs mb-2 font-medium text-slate-400">
                  <div>日</div><div>一</div><div>二</div><div>三</div><div>四</div><div>五</div><div>六</div>
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {/* Empty cells */}
                  <div className="aspect-square p-1"></div>
                  <div className="aspect-square p-1"></div>
                  {/* Days */}
                  {[...Array(12)].map((_, i) => {
                    const isLowest = i === 4; // Mock lowest price day
                    const isUnavailable = i === 1 || i === 8;
                    return (
                      <div 
                        key={i} 
                        className={`aspect-square flex flex-col items-center justify-center rounded-lg border ${
                          isLowest 
                            ? 'bg-rose-50 border-rose-200 text-rose-700 font-bold' 
                            : isUnavailable 
                              ? 'bg-slate-50 border-transparent text-slate-300' 
                              : 'bg-white border-slate-100 hover:border-blue-300 cursor-pointer text-slate-700'
                        }`}
                      >
                        <span className="text-sm">{i + 15}</span>
                        {!isUnavailable && (
                          <span className={`text-[10px] ${isLowest ? 'text-rose-500' : 'text-slate-400'}`}>
                            {isLowest ? `¥${deal.price}` : `¥${deal.price + 200 + (i * 50)}`}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 bg-slate-50 p-2 rounded-lg">
                  <div className="w-3 h-3 rounded-full bg-rose-100 border border-rose-200"></div>
                  <span>最低价日期 ({deal.price}元)</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm sticky top-6">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-slate-500 font-medium">包含机建燃油</span>
                  <span className="text-2xl font-bold text-slate-900">¥{deal.price}</span>
                </div>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-4 font-bold text-lg transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2">
                  去航司官网抢票 <ExternalLink className="w-5 h-5" />
                </button>
                <p className="text-center text-xs text-slate-400 mt-3">
                  跳转至 {deal.airline} 官方渠道，安全有保障
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
