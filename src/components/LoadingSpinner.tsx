import React from 'react';
import { Cloud, Sun, CloudRain } from 'lucide-react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative">
        {/* Animated weather icons */}
        <div className="flex items-center space-x-4 mb-4">
          <Sun className="w-8 h-8 text-yellow-400 animate-spin" />
          <Cloud className="w-10 h-10 text-blue-300 animate-bounce" />
          <CloudRain className="w-8 h-8 text-blue-400 animate-pulse" />
        </div>
        
        {/* Loading text */}
        <div className="text-center">
          <div className="text-white text-lg font-medium mb-2">
            Fetching Weather Data
          </div>
          <div className="text-white/60 text-sm">
            Please wait a moment...
          </div>
        </div>
      </div>
      
      {/* Progress bar */}
      <div className="w-48 h-1 bg-white/20 rounded-full mt-6 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-pulse"></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;