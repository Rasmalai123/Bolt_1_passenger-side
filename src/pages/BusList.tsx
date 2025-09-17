import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar } from 'lucide-react';
import { mockData } from '../data/mockData';
import BusCard from '../components/BusCard';

const BusList: React.FC = () => {
  const { destination } = useParams<{ destination: string }>();
  const navigate = useNavigate();
  
  const destinationName = destination?.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()) || '';
  
  const filteredBuses = mockData.buses.filter(bus => 
    bus.destination.toLowerCase() === destinationName.toLowerCase()
  );

  const handleTrackBus = (busNumber: number) => {
    navigate(`/track/${busNumber}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <div>
              <h1 className="text-lg font-bold text-gray-900">
                Buses to {destinationName}
              </h1>
              <div className="flex items-center gap-1 text-gray-600 text-sm">
                <MapPin size={14} />
                <span>From {mockData.currentStop}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* Route Info */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
              <span className="font-medium text-gray-900">Main Bazaar</span>
              <div className="flex-1 h-0.5 bg-gray-300 mx-2"></div>
              <div className="w-3 h-3 bg-green-600 rounded-full"></div>
              <span className="font-medium text-gray-900">{destinationName}</span>
            </div>
          </div>
        </div>

        {/* Bus List */}
        <div className="space-y-4">
          {filteredBuses.length > 0 ? (
            filteredBuses.map((bus) => (
              <BusCard
                key={bus.number}
                bus={bus}
                onTrack={() => handleTrackBus(bus.number)}
              />
            ))
          ) : (
            <div className="bg-white rounded-lg shadow-sm p-8 text-center">
              <p className="text-gray-500">No buses found for this destination.</p>
              <Link
                to="/schedule"
                className="text-blue-600 hover:text-blue-700 font-medium mt-2 inline-block"
              >
                View full station schedule
              </Link>
            </div>
          )}
        </div>

        {/* Quick Links */}
        <div className="mt-8 bg-white rounded-lg shadow-sm p-4">
          <h3 className="font-semibold text-gray-900 mb-3">More Options</h3>
          <div className="space-y-2">
            <Link
              to="/schedule"
              className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <Calendar className="text-blue-600" size={20} />
              <span className="font-medium text-gray-900">View Full Station Schedule</span>
            </Link>
            <Link
              to="/trip-planner"
              className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <MapPin className="text-green-600" size={20} />
              <span className="font-medium text-gray-900">Plan Different Route</span>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BusList;