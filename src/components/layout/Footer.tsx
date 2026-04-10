import React from 'react';
import { Plane } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-50 border-t border-zinc-200 mt-12">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="flex items-center text-zinc-900">
            <Plane className="h-6 w-6 text-blue-600 mr-2" />
            <span className="text-lg font-semibold tracking-tight">特价机汇</span>
          </div>
          <p className="text-zinc-500 text-sm text-center">
            致力于用 AI 帮你发现高性价比机票，让旅行更简单。
          </p>
          <div className="flex space-x-6 mt-4">
            <a href="#" className="text-zinc-400 hover:text-zinc-500">
              关于我们
            </a>
            <a href="#" className="text-zinc-400 hover:text-zinc-500">
              使用条款
            </a>
            <a href="#" className="text-zinc-400 hover:text-zinc-500">
              隐私政策
            </a>
          </div>
          <p className="text-zinc-400 text-xs mt-8">
            &copy; 2026 特价机汇 (MVP Demo). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;