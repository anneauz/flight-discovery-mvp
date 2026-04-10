import React, { useState } from 'react';
import HeroSection, { SearchParams } from '../components/home/HeroSection';
import DealsFeed from '../components/home/DealsFeed';

import { AlertData } from '../App';

interface HomeProps {
  onOpenCreateAlert: (data?: AlertData) => void;
}

export default function Home({ onOpenCreateAlert }: HomeProps) {
  const [searchParams, setSearchParams] = useState<SearchParams>({
    origin: '',
    destination: '',
    budget: ''
  });

  const handleClearSearch = () => {
    setSearchParams({ origin: '', destination: '', budget: '' });
  };

  return (
    <div className="w-full flex-1">
      <HeroSection onSearch={setSearchParams} searchParams={searchParams} />
      <DealsFeed 
        searchParams={searchParams} 
        onClearSearch={handleClearSearch} 
        onOpenCreateAlert={onOpenCreateAlert} 
      />
    </div>
  );
}