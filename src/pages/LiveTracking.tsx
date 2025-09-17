import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, Bus, Users } from 'lucide-react';
import { mockData } from '../data/mockData';
import CrowdIndicator from '../components/CrowdIndicator';
import StationPopup from '../components/StationPopup';

const LiveTracking: React.FC = () => {
  const { busNumber } = useParams<{ busNumber: string }>();
  const navigate = useNavigate();
  const [selectedStation, setSelectedStation] = useState<any>(null);
  const [countdown, setCountdown] = useState(180); // 3 minutes in seconds

  const bus = mockData.buses.find(b => b.number === parseInt(busNumber || '0'));
  
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(prev => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (!bus) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500">Bus not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-lg font-bold text-gray-900">Bus {bus.number} Live Tracking</h1>
              <div className="flex items-center gap-1 text-gray-600 text-sm">
                <MapPin size={14} />
                <span>To {bus.destination}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* ETA Card */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="text-center">
            <div className="bg-blue-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <Bus className="text-blue-600" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Arriving in {formatTime(countdown)}
            </h2>
            <div className="flex items-center justify-center gap-4">
              <CrowdIndicator level={bus.crowd} />
            </div>
          </div>
        </div>

        {/* Mock Map */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <h3 className="font-semibold text-gray-900 mb-4">Live Map</h3>
          <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center relative overflow-hidden">
            {/* Mock map with route line */}
            <div className="absolute inset-4">
              {/* Route line */}
              <div className="absolute top-1/2 left-4 right-4 h-1 bg-blue-300 rounded-full transform -translate-y-1/2"></div>
              
              {/* Bus icon (moving) */}
              <div className="absolute top-1/2 left-12 transform -translate-y-1/2 -translate-x-1/2">
                <div className="bg-blue-600 p-2 rounded-lg shadow-lg animate-pulse">
                  <Bus className="text-white" size={16} />
                </div>
              </div>
              
              {/* Station markers */}
              <div className="absolute top-1/2 left-4 transform -translate-y-1/2 -translate-x-1/2">
                <div className="w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow"></div>
              </div>
              <div className="absolute top-1/2 right-4 transform -translate-y-1/2 translate-x-1/2">
                <div className="w-3 h-3 bg-red-500 rounded-full border-2 border-white shadow"></div>
              </div>
            </div>
            
            <p className="text-gray-500 text-center">
              Live GPS tracking<br />
              <span className="text-sm">Bus is approaching your stop</span>
            </p>
          </div>
        </div>

        {/* Route Stations */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-4">Route Stations</h3>
          <div className="space-y-3">
            {bus.route.map((station, index) => {
              const stationData = mockData.stations.find(s => s.name === station);
              const isCurrentStop = station === "Main Bazaar";
              const isPassed = false; // In real app, this would be dynamic
              
              return (
                <div
                  key={station}
                  onClick={() => stationData && setSelectedStation(stationData)}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                >
                  <div className="flex-shrink-0">
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      isCurrentStop 
                        ? 'bg-green-500 border-green-500' 
                        : isPassed 
                          ? 'bg-blue-500 border-blue-500'
                          : 'bg-gray-300 border-gray-300'
                    }`}>
                      {isCurrentStop && (
                        <div className="w-2 h-2 bg-white rounded-full absolute top-1 left-1"></div>
                      )}
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`font-medium ${
                        isCurrentStop ? 'text-green-700' : 'text-gray-900'
                      }`}>
                        {station}
                      </span>
                      {isCurrentStop && (
                        <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                          Current
                        </span>
                      )}
                    </div>
                    {stationData && stationData.arrivals.length > 0 && (
                      <p className="text-sm text-gray-500">
                        {stationData.arrivals[0]}
                      </p>
                    )}
                  </div>
                  <div className="flex-shrink-0">
                    <MapPin size={16} className="text-gray-400" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Station Popup */}
      {selectedStation && (
        <StationPopup
          station={selectedStation}
          onClose={() => setSelectedStation(null)}
        />
      )}
    </div>
  );
};

export default LiveTracking;