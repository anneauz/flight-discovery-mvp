import React, { useState } from 'react';
import { BellRing, MapPin, Target, Activity, Flame, MessageCircle, Mail, Power, Plus } from 'lucide-react';
import { mockSubscriptions, Subscription } from '../data/mockData';

interface SubscriptionsProps {
  onOpenCreateAlert: () => void;
}

export default function Subscriptions({ onOpenCreateAlert }: SubscriptionsProps) {
  const [subs, setSubs] = useState<Subscription[]>(mockSubscriptions);

  const toggleSubscription = (id: string) => {
    setSubs(prev => prev.map(sub => 
      sub.id === id ? { ...sub, active: !sub.active } : sub
    ));
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto w-full flex-1">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center shadow-inner border border-blue-200">
            <BellRing className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">我的订阅</h1>
            <p className="text-slate-500 mt-1 font-medium text-lg">
              AI 24小时不间断盯盘，不错过任何一个神仙特价
            </p>
          </div>
        </div>
        <button 
          onClick={onOpenCreateAlert}
          className="flex items-center gap-2 bg-slate-900 hover:bg-black text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-slate-300 transition-all transform hover:-translate-y-0.5"
        >
          <Plus className="w-5 h-5" />
          新建订阅
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subs.map(sub => (
          <div 
            key={sub.id} 
            className={`relative bg-white rounded-3xl border-2 transition-all duration-300 overflow-hidden shadow-sm ${
              sub.active ? 'border-blue-100 hover:border-blue-300 hover:shadow-xl' : 'border-slate-100 opacity-75'
            }`}
          >
            {/* Status Header */}
            <div className={`px-6 py-4 flex justify-between items-center border-b ${
              sub.active ? 'bg-slate-50 border-slate-100' : 'bg-slate-50/50 border-slate-100'
            }`}>
              <div className="flex items-center gap-2">
                {sub.active ? (
                  sub.status === 'found' ? (
                    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-rose-100 text-rose-700 rounded-lg text-xs font-bold border border-rose-200 animate-pulse">
                      <Flame className="w-3.5 h-3.5" /> 发现 {sub.matchCount} 个特价
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-bold border border-emerald-200">
                      <Activity className="w-3.5 h-3.5" /> 正在盯盘中
                    </div>
                  )
                ) : (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-200 text-slate-500 rounded-lg text-xs font-bold">
                    <Power className="w-3.5 h-3.5" /> 已暂停
                  </div>
                )}
              </div>
              
              {/* Toggle Switch */}
              <button 
                onClick={() => toggleSubscription(sub.id)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
                  sub.active ? 'bg-blue-600' : 'bg-slate-300'
                }`}
              >
                <span 
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    sub.active ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex-1">
                  <div className="text-xs text-slate-400 font-bold mb-1 flex items-center gap-1"><MapPin className="w-3.5 h-3.5"/> 出发</div>
                  <div className="text-lg font-extrabold text-slate-800">{sub.origin}</div>
                </div>
                <div className="w-8 border-t-2 border-dashed border-slate-300"></div>
                <div className="flex-1 text-right">
                  <div className="text-xs text-slate-400 font-bold mb-1 flex items-center justify-end gap-1"><Target className="w-3.5 h-3.5"/> 目的</div>
                  <div className="text-lg font-extrabold text-blue-600">{sub.destination}</div>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div>
                  <div className="text-xs text-slate-500 font-bold mb-0.5">目标价位</div>
                  <div className="text-xl font-black text-slate-900">
                    <span className="text-sm font-bold text-slate-500 mr-1">低于</span>
                    ¥{sub.targetPrice}
                  </div>
                </div>
                
                <div className="flex gap-2">
                  {sub.methods.map(m => (
                    <div key={m} className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 shadow-sm" title={m === 'wechat' ? '微信提醒' : '邮件提醒'}>
                      {m === 'wechat' ? <MessageCircle className="w-4 h-4 text-green-500" /> : <Mail className="w-4 h-4 text-blue-500" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* View Matches Button */}
            {sub.active && sub.status === 'found' && (
              <div className="px-6 pb-6">
                <button className="w-full bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold py-3 rounded-xl border border-rose-200 transition-colors">
                  立即查看特价机票
                </button>
              </div>
            )}
          </div>
        ))}

        {/* Create New Card (Empty state placeholder) */}
        <button 
          onClick={onOpenCreateAlert}
          className="relative bg-slate-50 hover:bg-blue-50 rounded-3xl border-2 border-dashed border-slate-300 hover:border-blue-400 transition-all duration-300 flex flex-col items-center justify-center min-h-[280px] group"
        >
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
            <Plus className="w-8 h-8 text-slate-400 group-hover:text-blue-500" />
          </div>
          <h3 className="text-lg font-bold text-slate-600 group-hover:text-blue-700">添加新的盯盘任务</h3>
          <p className="text-slate-400 text-sm mt-1">支持多路线、多价格同时监控</p>
        </button>

      </div>
    </div>
  );
}