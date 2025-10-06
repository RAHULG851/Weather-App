import React from 'react';
import { Clock, MapPin } from 'lucide-react';

interface LastSearchedProps {
  city: string;
  onSearch: (city: string) => void;
}

const LastSearched: React.FC<LastSearchedProps> = ({ city, onSearch }) => {
  if (!city) return null;

  return (
    <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 mb-6 border border-white/10">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Clock className="w-5 h-5 text-blue-400" />
          <div>
            <div className="text-white/80 text-sm">Last searched</div>
            <div className="text-white font-medium">{city}</div>
          </div>
        </div>
        <button
          onClick={() => onSearch(city)}
          className="flex items-center space-x-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 px-3 py-2 rounded-lg transition-colors duration-200"
        >
          <MapPin className="w-4 h-4" />
          <span className="text-sm">Search Again</span>
        </button>
      </div>
    </div>
  );
};

export default LastSearched;