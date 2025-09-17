import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, ArrowRight, Clock, Bus } from 'lucide-react';
import { mockData } from '../data/mockData';
import CrowdIndicator from '../components/CrowdIndicator';

const TripPlanner: React.FC = () => {
  const navigate = useNavigate();
  const [fromStop, setFromStop] = useState(mockData.currentStop);
  const [toStop, setToStop] = useState('');
  const [showResults, setShowResults] = useState(false);

  const allStops = [
    mockData.currentStop,
    ...mockData.destinations,
    'Hospital',
    'Railway Station',
    'Airport',
    'Industrial Area'
  ];

  const handlePlanTrip = () => {
    if (toStop) {
      setShowResults(true);
    }
  };

  const bestOption = mockData.buses[0]; // Mock best option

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
              <h1 className="text-lg font-bold text-gray-900">Trip Planner</h1>
              <p className="text-gray-600 text-sm">Find the best route for your journey</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* Trip Planning Form */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="space-y-6">
            {/* From */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin size={16} className="inline mr-1" />
                From
              </label>
              <select
                value={fromStop}
                onChange={(e) => setFromStop(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {allStops.map((stop) => (
                  <option key={stop} value={stop}>
                    {stop}
                  </option>
                ))}
              </select>
            </div>

            {/* Arrow */}
            <div className="flex justify-center">
              <div className="bg-blue-100 p-2 rounded-full">
                <ArrowRight className="text-blue-600" size={20} />
              </div>
            </div>

            {/* To */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin size={16} className="inline mr-1" />
                To
              </label>
              <select
                value={toStop}
                onChange={(e) => setToStop(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select destination</option>
                {allStops
                  .filter(stop => stop !== fromStop)
                  .map((stop) => (
                    <option key={stop} value={stop}>
                      {stop}
                    </option>
                  ))}
              </select>
            </div>

            {/* Plan Button */}
            <button
              onClick={handlePlanTrip}
              disabled={!toStop}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold transition-colors"
            >
              Find Best Route
            </button>
          </div>
        </div>

        {/* Results */}
        {showResults && (
          <>
            {/* Best Option */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6 border-2 border-green-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-green-100 p-2 rounded-lg">
                  <Bus className="text-green-600" size={20} />
                </div>
                <h3 className="font-bold text-lg text-gray-900">Best Option</h3>
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">
                  RECOMMENDED
                </span>
              </div>
              
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-green-800">Bus {bestOption.number}</h4>
                  <div className="flex items-center gap-1 text-green-700">
                    <Clock size={16} />
                    <span className="font-semibold">{bestOption.eta}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-green-700">Direct route to {toStop}</span>
                  <CrowdIndicator level={bestOption.crowd} />
                </div>
              </div>

              <button
                onClick={() => navigate(`/track/${bestOption.number}`)}
                className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Track This Bus
              </button>
            </div>

            {/* Alternative Options */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-4">Alternative Routes</h3>
              
              <div className="space-y-4">
                {mockData.buses.slice(1).map((bus) => (
                  <div
                    key={bus.number}
                    className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-600 text-white p-2 rounded-lg w-8 h-8 flex items-center justify-center text-sm font-bold">
                          {bus.number}
                        </div>
                        <span className="font-semibold">Bus {bus.number}</span>
                      </div>
                      <div className="flex items-center gap-1 text-blue-600">
                        <Clock size={16} />
                        <span className="font-semibold">{bus.eta}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 text-sm">Via {bus.destination}</span>
                      <CrowdIndicator level={bus.crowd} />
                    </div>
                    
                    <button
                      onClick={() => navigate(`/track/${bus.number}`)}
                      className="mt-3 w-full bg-gray-600 hover:bg-gray-700 text-white py-2 rounded-lg font-medium transition-colors"
                    >
                      Track This Bus
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Tips */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-800 mb-2">Planning Tips</h3>
          <ul className="text-blue-700 text-sm space-y-1">
            <li>• Green crowd levels mean more comfortable journey</li>
            <li>• Consider buses with shorter ETAs to avoid waiting</li>
            <li>• Direct routes are usually faster than transfers</li>
            <li>• Check live tracking for real-time updates</li>
          </ul>
        </div>
      </main>
    </div>
  );
};

export default TripPlanner;