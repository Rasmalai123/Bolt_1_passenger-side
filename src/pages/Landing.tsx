import React, { useState } from 'react';
import { QrCode, MapPin, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { mockData } from '../data/mockData';

const Landing: React.FC = () => {
  const [showDestinationModal, setShowDestinationModal] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState('');
  const navigate = useNavigate();

  const handleScanComplete = () => {
    setShowDestinationModal(true);
  };

  const handleShowBuses = () => {
    if (selectedDestination) {
      navigate(`/buses/${selectedDestination.replace(' ', '-').toLowerCase()}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-teal-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b-2 border-blue-600">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <QrCode className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-bold text-gray-900">MargaSanchār</h1>
          </div>
          <p className="text-sm text-gray-600 mt-1">Smart Public Transport Tracking</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Current Location */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="text-green-600" size={24} />
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Current Location</h2>
              <p className="text-gray-600">Auto-detected from QR scan</p>
            </div>
          </div>
          
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="font-bold text-green-800 text-lg">{mockData.currentStop}</p>
          </div>
        </div>

        {/* QR Scan Simulation */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="text-center">
            <div className="bg-gray-100 border-2 border-dashed border-gray-300 rounded-xl p-8 mb-6">
              <QrCode size={64} className="mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600 mb-4">QR Code Scanner</p>
              <p className="text-sm text-gray-500">Scan the QR code at your bus stop</p>
            </div>
            
            <button
              onClick={handleScanComplete}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center gap-2 mx-auto"
            >
              <QrCode size={20} />
              Simulate QR Scan Complete
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="font-bold text-lg text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              onClick={() => navigate('/schedule')}
              className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
            >
              <div className="bg-teal-100 p-2 rounded-lg">
                <MapPin className="text-teal-600" size={20} />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Full Schedule</p>
                <p className="text-sm text-gray-600">View all buses at this stop</p>
              </div>
            </button>
            
            <button
              onClick={() => navigate('/trip-planner')}
              className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-left"
            >
              <div className="bg-green-100 p-2 rounded-lg">
                <ArrowRight className="text-green-600" size={20} />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Plan Trip</p>
                <p className="text-sm text-gray-600">Find best route options</p>
              </div>
            </button>
          </div>
        </div>
      </main>

      {/* Destination Modal */}
      {showDestinationModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-sm w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Where are you going?</h3>
            
            <div className="space-y-3 mb-6">
              {mockData.destinations.map((destination) => (
                <label
                  key={destination}
                  className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                >
                  <input
                    type="radio"
                    name="destination"
                    value={destination}
                    onChange={(e) => setSelectedDestination(e.target.value)}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="font-medium text-gray-900">{destination}</span>
                </label>
              ))}
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowDestinationModal(false)}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-lg font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleShowBuses}
                disabled={!selectedDestination}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold transition-colors"
              >
                Show Buses
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-4xl mx-auto px-4 py-6 text-center">
          <p className="text-gray-600 text-sm">
            <strong>MargaSanchār</strong> - Inclusive Mobility for Tier-2/Tier-3 Cities
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;