import React from 'react';
import { X, MapPin, Bus } from 'lucide-react';
import { Station } from '../data/mockData';

interface StationPopupProps {
  station: Station;
  onClose: () => void;
}

const StationPopup: React.FC<StationPopupProps> = ({ station, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-sm w-full max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-2">
            <MapPin className="text-blue-600" size={20} />
            <h3 className="font-bold text-lg">{station.name}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="p-4 space-y-4">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <Bus size={16} className="text-green-600" />
              Currently at Station
            </h4>
            {station.currentBuses.length > 0 ? (
              <div className="space-y-1">
                {station.currentBuses.map((bus, index) => (
                  <div key={index} className="text-sm bg-green-50 text-green-800 p-2 rounded">
                    {bus}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No buses currently at this station</p>
            )}
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Arriving Soon</h4>
            {station.arrivals.length > 0 ? (
              <div className="space-y-1">
                {station.arrivals.map((arrival, index) => (
                  <div key={index} className="text-sm bg-blue-50 text-blue-800 p-2 rounded">
                    {arrival}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-sm">No upcoming arrivals</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StationPopup;