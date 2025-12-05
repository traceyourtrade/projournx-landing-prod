"use client";

import React from 'react';

import BrokerCard from '@/components/pages/broker/brokerCard';
import { CustomSearchBar } from '@/components/pages/broker/customSearch';

import { brokersData } from '@/helpers/constants';

export default function BrokersPage() {
  const [searchTerm, setSearchTerm] = React.useState<string>("");

  const handleOnSearch = () => {
    console.log(searchTerm)
  }

  return (
    <div className="min-h-screen text-foreground">
      <main className="container mx-auto px-4 py-16 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tight mb-2">All Brokers and Integrations</h1>
          <div className='flex justify-center mt-4 w-full'>
            <CustomSearchBar 
              value={searchTerm}
              setValue={setSearchTerm}
              onSearch={handleOnSearch}
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {brokersData.map((broker, index) => (
            <BrokerCard key={index} broker={broker} />
          ))}
        </div>
      </main>
    </div>
  );
}