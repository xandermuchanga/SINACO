import React from 'react';
import { SINACO_STATS } from '../../data/mockData';
import { Users, MapPin, Scale, Building2 } from 'lucide-react';

export const StatsSection: React.FC = () => {
  return (
    <section className="bg-white dark:bg-[#1A1A1A] border-b border-gray-200 dark:border-neutral-800 transition-colors shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center divide-y md:divide-y-0 md:divide-x divide-gray-200 dark:divide-neutral-800">
          {SINACO_STATS.map((stat, idx) => (
            <div key={idx} className={`text-center ${idx > 0 ? 'pt-4 md:pt-0' : ''}`}>
              <div className="text-2xl sm:text-3xl font-bold text-[#1A1A1A] dark:text-white">
                {stat.value}
              </div>
              <div className="text-[10px] uppercase text-[#0E7A3B] dark:text-[#FFD100] font-bold tracking-wider mt-1">
                {stat.label}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 max-w-[200px] mx-auto hidden sm:block">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
