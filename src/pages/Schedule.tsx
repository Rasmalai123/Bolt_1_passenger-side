import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bus, Clock, MapPin } from 'lucide-react';
import { mockData } from '../data/mockData';
import CrowdIndicator from '../components/CrowdIndicator';

const Schedule: React.FC = () => {
  const navigate = useNavigate();

  const handleBusClick = (busNumber: number) => {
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
              <h1 className="text-lg font-bold text-gray-900">Station Schedule</h1>
              <div className="flex items-center gap-1 text-gray-600 text-sm">
                <MapPin size={14} />
                <span>{mockData.currentStop}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* Schedule Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="bg-blue-600 text-white p-4">
            <h2 className="font-bold text-lg flex items-center gap-2">
              <Bus size={20} />
              All Buses at {mockData.currentStop}
            </h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Bus No.
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Destination
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ETA
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Crowd Level
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {mockData.allSchedule.map((bus) => (
                  <tr
                    key={bus.number}
                    onClick={() => handleBusClick(bus.number)}
                    className="hover:bg-blue-50 cursor-pointer transition-colors duration-150"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-600 text-white p-2 rounded-lg w-8 h-8 flex items-center justify-center text-sm font-bold">
                          {bus.number}
                        </div>
                        <span className="font-medium text-gray-900">Bus {bus.number}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1">
                        <MapPin size={16} className="text-gray-400" />
                        <span className="text-gray-900">{bus.destination}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1 text-blue-600 font-semibold">
                        <Clock size={16} />
                        <span>{bus.eta}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <CrowdIndicator level={bus.crowd} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Card */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-800 mb-2">How to use this schedule</h3>
          <ul className="text-blue-700 text-sm space-y-1">
            <li>• Click on any bus to track it live</li>
            <li>• ETAs are updated in real-time</li>
            <li>• Crowd levels help you plan your journey</li>
            <li>• Green = Low crowding, Yellow = Medium, Red = High</li>
          </ul>
        </div>
      </main>
    </div>
  );
};

export default Schedule;