import React from 'react';
import { Rocket } from 'lucide-react';

interface ComingSoonProps {
  title: string;
}

export default function ComingSoon({ title }: ComingSoonProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center py-24 px-4 text-center animate-in fade-in zoom-in-95 duration-500">
      <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6 shadow-inner">
        <Rocket className="w-12 h-12 text-blue-500 animate-bounce" />
      </div>
      <h2 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">
        「{title}」正在建设中 🚧
      </h2>
      <p className="text-slate-500 max-w-md mx-auto text-lg">
        我们的工程师正在疯狂敲代码，这个激动人心的新功能马上就会和大家见面啦！敬请期待。
      </p>
      
      <button className="mt-8 px-6 py-2.5 bg-white border-2 border-slate-200 text-slate-600 font-semibold rounded-xl hover:border-blue-600 hover:text-blue-600 transition-colors shadow-sm">
        看看别的特价
      </button>
    </div>
  );
}