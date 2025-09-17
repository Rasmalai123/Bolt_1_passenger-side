import React from 'react';
import { Users } from 'lucide-react';

interface CrowdIndicatorProps {
  level: 'Low' | 'Medium' | 'High';
  showText?: boolean;
}

const CrowdIndicator: React.FC<CrowdIndicatorProps> = ({ level, showText = true }) => {
  const getColor = () => {
    switch (level) {
      case 'Low': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'High': return 'text-red-600 bg-red-100';
    }
  };

  const getDotColor = () => {
    switch (level) {
      case 'Low': return 'bg-green-500';
      case 'Medium': return 'bg-yellow-500';
      case 'High': return 'bg-red-500';
    }
  };

  return (
    <div className="flex items-center gap-2">
      <div className={`p-1.5 rounded-full ${getColor()}`}>
        <Users size={14} />
      </div>
      {showText && (
        <>
          <span className="text-sm font-medium text-gray-700">{level}</span>
          <div className={`w-2 h-2 rounded-full ${getDotColor()}`}></div>
        </>
      )}
    </div>
  );
};

export default CrowdIndicator;