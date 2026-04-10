import React, { useState, useEffect } from 'react';
import { X, BellRing, MapPin, PlaneTakeoff, MessageCircle, Mail } from 'lucide-react';
import { AlertData } from '../../App';

interface CreateAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreate: (alertData: any) => void;
  prefilledData?: AlertData;
}

export default function CreateAlertModal({ isOpen, onClose, onCreate, prefilledData }: CreateAlertModalProps) {
  const [origin, setOrigin] = useState('上海');
  const [destination, setDestination] = useState('');
  const [targetPrice, setTargetPrice] = useState('');
  const [methods, setMethods] = useState<string[]>(['wechat']);

  useEffect(() => {
    if (isOpen) {
      setOrigin(prefilledData?.origin || '上海');
      setDestination(prefilledData?.destination || '');
      setTargetPrice(prefilledData?.targetPrice ? String(prefilledData.targetPrice) : '');
    }
  }, [isOpen, prefilledData]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreate({
      origin,
      destination: destination || '不限目的地',
      targetPrice: Number(targetPrice) || 1000,
      methods
    });
    onClose();
  };

  const toggleMethod = (method: string) => {
    setMethods(prev => 
      prev.includes(method) ? prev.filter(m => m !== method) : [...prev, method]
    );
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose}></div>

      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white text-center relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto mb-3 shadow-inner">
            <BellRing className="w-8 h-8 text-white animate-pulse" />
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight">新建 AI 降价订阅</h2>
          <p className="text-blue-100 text-sm mt-1">24小时不间断盯盘，发现好价秒推给你</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-slate-400" /> 出发地
              </label>
              <input 
                type="text" 
                value={origin}
                onChange={e => setOrigin(e.target.value)}
                placeholder="例如：上海"
                required
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5 flex items-center gap-1.5">
                <PlaneTakeoff className="w-4 h-4 text-slate-400" /> 目的地
              </label>
              <input 
                type="text" 
                value={destination}
                onChange={e => setDestination(e.target.value)}
                placeholder="例如：日本 / 海岛 / 不限"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-1.5">
                心理价位 (低于此价格提醒)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">¥</span>
                <input 
                  type="number" 
                  value={targetPrice}
                  onChange={e => setTargetPrice(e.target.value)}
                  placeholder="1000"
                  required
                  className="w-full pl-8 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">提醒方式</label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => toggleMethod('wechat')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-colors ${
                    methods.includes('wechat') ? 'border-green-500 bg-green-50 text-green-700 font-bold' : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <MessageCircle className="w-5 h-5" />
                  微信推送
                </button>
                <button
                  type="button"
                  onClick={() => toggleMethod('email')}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-colors ${
                    methods.includes('email') ? 'border-blue-500 bg-blue-50 text-blue-700 font-bold' : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                  }`}
                >
                  <Mail className="w-5 h-5" />
                  邮件提醒
                </button>
              </div>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full mt-6 bg-slate-900 hover:bg-black text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-slate-200 transition-all flex items-center justify-center gap-2"
          >
            <BellRing className="w-5 h-5" />
            创建 AI 盯盘助手
          </button>

        </form>
      </div>
    </div>
  );
}