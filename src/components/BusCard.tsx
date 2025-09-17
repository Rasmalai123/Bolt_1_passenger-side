import React from 'react';
import { Bus, Clock, MapPin } from 'lucide-react';
import { Bus as BusType } from '../data/mockData';
import CrowdIndicator from './CrowdIndicator';

interface BusCardProps {
  bus: BusType;
  onTrack: () => void;
}

const BusCard: React.FC<BusCardProps> = ({ bus, onTrack }) => {
  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4 hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <Bus size={20} />
          </div>
          <div>
            <h3 className="font-bold text-lg text-gray-900">Bus {bus.number}</h3>
            <div className="flex items-center gap-1 text-gray-600">
              <MapPin size={14} />
              <span className="text-sm">{bus.destination}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1 text-blue-600 font-semibold">
            <Clock size={16} />
            <span>{bus.eta}</span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center justify-between">
        <CrowdIndicator level={bus.crowd} />
        <button
          onClick={onTrack}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
        >
          Track Live
        </button>
      </div>
    </div>
  );
};

export default BusCard;