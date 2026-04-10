import React from 'react';
import { Zap, Flame, Clock, Bug, ExternalLink, Frown } from 'lucide-react';
import { flashNews, FlashNews } from '../data/mockData';

export default function Deals() {
  const getTagStyle = (type: FlashNews['type'], status: FlashNews['status']) => {
    if (status === 'expired') return 'bg-slate-100 text-slate-500 border-slate-200';
    switch (type) {
      case 'bug': return 'bg-rose-100 text-rose-700 border-rose-200';
      case 'flash': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'promo': return 'bg-blue-100 text-blue-700 border-blue-200';
    }
  };

  const getTagIcon = (type: FlashNews['type'], status: FlashNews['status']) => {
    if (status === 'expired') return <Clock className="w-3.5 h-3.5" />;
    switch (type) {
      case 'bug': return <Bug className="w-3.5 h-3.5" />;
      case 'flash': return <Zap className="w-3.5 h-3.5" />;
      case 'promo': return <Flame className="w-3.5 h-3.5" />;
    }
  };

  const getTagLabel = (type: FlashNews['type'], status: FlashNews['status']) => {
    if (status === 'expired') return '已结束';
    switch (type) {
      case 'bug': return 'Bug 价';
      case 'flash': return '限时秒杀';
      case 'promo': return '航司大促';
    }
  };

  return (
    <div className="w-full flex-1 bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        {/* Header Warning */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start sm:items-center gap-3 mb-8 shadow-sm">
          <div className="bg-amber-100 p-2 rounded-full flex-shrink-0 mt-1 sm:mt-0">
            <Zap className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h2 className="text-amber-800 font-bold text-sm sm:text-base">快讯信息时效性极强</h2>
            <p className="text-amber-700/80 text-xs sm:text-sm mt-0.5">
              Bug 价和秒杀随时可能被修复或抢空，请注意查看发布时间，拼手速的时候到了！
            </p>
          </div>
        </div>

        {/* Timeline Feed */}
        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
          {flashNews.map((news, idx) => {
            const isExpired = news.status === 'expired';
            
            return (
              <div key={news.id} className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active ${isExpired ? 'opacity-60 grayscale-[0.5]' : ''}`}>
                
                {/* Timeline Icon Node */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-50 bg-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <div className={`w-3 h-3 rounded-full ${
                    isExpired ? 'bg-slate-300' : 
                    news.type === 'bug' ? 'bg-rose-500 animate-pulse' : 
                    news.type === 'flash' ? 'bg-amber-500' : 'bg-blue-500'
                  }`}></div>
                </div>
                
                {/* Card */}
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  
                  {/* Meta */}
                  <div className="flex justify-between items-center mb-3">
                    <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold border ${getTagStyle(news.type, news.status)}`}>
                      {getTagIcon(news.type, news.status)}
                      {getTagLabel(news.type, news.status)}
                    </span>
                    <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                      {news.time}
                    </span>
                  </div>
                  
                  {/* Title & Content */}
                  <h3 className={`text-lg font-bold mb-2 leading-snug ${isExpired ? 'text-slate-600' : 'text-slate-900'}`}>
                    {news.title}
                  </h3>
                  <p className="text-sm text-slate-500 mb-4 line-clamp-3">
                    {news.content}
                  </p>
                  
                  {/* Footer Action */}
                  <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                    <div className="flex items-center gap-2">
                      <img src={news.airlineLogo} alt={news.airline} className="w-5 h-5 rounded-full bg-slate-100" />
                      <span className="text-xs font-medium text-slate-500">{news.airline}</span>
                    </div>
                    
                    {!isExpired ? (
                      <button className="flex items-center gap-1.5 px-4 py-2 bg-slate-900 hover:bg-black text-white text-xs font-bold rounded-lg transition-colors">
                        立即去抢 <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <button disabled className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 text-slate-400 text-xs font-bold rounded-lg cursor-not-allowed">
                        拍大腿，错过了 <Frown className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
        
        {/* End of feed */}
        <div className="text-center mt-12 text-sm font-medium text-slate-400">
          没有更多快讯了，去首页看看常规特价吧
        </div>
      </div>
    </div>
  );
}