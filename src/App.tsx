import React, { useState } from 'react';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Inspire from './pages/Inspire';
import Deals from './pages/Deals';
import Subscriptions from './pages/Subscriptions';
import ComingSoon from './components/shared/ComingSoon';
import CreateAlertModal from './components/shared/CreateAlertModal';
import { BellRing } from 'lucide-react';

export type PageType = 'home' | 'inspire' | 'deals' | 'subscriptions';

export interface AlertData {
  origin?: string;
  destination?: string;
  targetPrice?: number;
}

function App() {
  const [activePage, setActivePage] = useState<PageType>('home');
  const [isAlertModalOpen, setIsAlertModalOpen] = useState(false);
  const [prefilledAlertData, setPrefilledAlertData] = useState<AlertData>({});

  const handleOpenCreateAlert = (data?: AlertData) => {
    setPrefilledAlertData(data || {});
    setIsAlertModalOpen(true);
  };

  const handleCreateAlert = (alertData: any) => {
    console.log('Created alert:', alertData);
    alert(`成功创建盯盘任务！\n出发：${alertData.origin}\n目的：${alertData.destination}\n价格：低于 ¥${alertData.targetPrice}`);
    // Ideally, update the subscriptions state here. For Showcase, alert is fine.
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home': 
        return <Home onOpenCreateAlert={handleOpenCreateAlert} />;
      case 'inspire': 
        return <Inspire onOpenCreateAlert={handleOpenCreateAlert} />;
      case 'deals': 
        return <Deals />;
      case 'subscriptions': 
        return <Subscriptions onOpenCreateAlert={() => handleOpenCreateAlert()} />;
      default: 
        return <Home onOpenCreateAlert={handleOpenCreateAlert} />;
    }
  };

  return (
    <Layout activePage={activePage} onNavigate={setActivePage}>
      {renderPage()}

      {/* Global Floating Action Button for Subscriptions */}
      <button 
        onClick={() => handleOpenCreateAlert()}
        className="fixed bottom-8 right-8 z-40 bg-slate-900 hover:bg-black text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-200 group"
        title="新建降价订阅"
      >
        <BellRing className="w-6 h-6 animate-pulse group-hover:animate-none" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full border-2 border-white"></span>
      </button>

      {/* Global Create Alert Modal */}
      <CreateAlertModal 
        isOpen={isAlertModalOpen} 
        onClose={() => setIsAlertModalOpen(false)} 
        onCreate={handleCreateAlert}
        prefilledData={prefilledAlertData}
      />
    </Layout>
  );
}

export default App;