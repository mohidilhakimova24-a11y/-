
import React from 'react';
import { LootItem } from '../types';
import { MAX_ENERGY } from '../constants';

interface StatusBarProps {
  rank: string;
  energy: number;
  inventory: LootItem[];
}

const StatusBar: React.FC<StatusBarProps> = ({ rank, energy, inventory }) => {
  const energyPercentage = (energy / MAX_ENERGY) * 100;

  return (
    <div className="bg-black/50 backdrop-blur-sm p-4 rounded-lg border border-cyan-500/30 sticky top-0 z-10 shadow-lg shadow-cyan-500/10">
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="text-center md:text-left">
          <p className="text-sm text-cyan-300 uppercase tracking-widest">Ранг</p>
          <p className="text-xl font-bold text-white">{rank}</p>
        </div>
        <div className="text-center md:text-left">
          <p className="text-sm text-cyan-300 uppercase tracking-widest">Корабль</p>
          <p className="text-xl font-bold text-white">"Starling-1"</p>
        </div>
        <div className="w-full md:w-auto md:min-w-[200px]">
          <p className="text-sm text-cyan-300 uppercase tracking-widest mb-1 text-center md:text-left">Энергия: {energy}/{MAX_ENERGY}</p>
          <div className="w-full bg-gray-700 rounded-full h-4 border-2 border-gray-600">
            <div
              className="bg-green-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${energyPercentage}%` }}
            ></div>
          </div>
        </div>
      </div>
      {inventory.length > 0 && (
        <div className="mt-4 pt-2 border-t border-cyan-500/20">
          <p className="text-sm text-cyan-300 uppercase tracking-widest text-center md:text-left">Инвентарь</p>
          <div className="flex flex-wrap gap-2 mt-1 justify-center md:justify-start">
            {inventory.map((item, index) => (
              <span key={index} className="text-lg" title={item}>{item.split(' ')[0]}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StatusBar;
