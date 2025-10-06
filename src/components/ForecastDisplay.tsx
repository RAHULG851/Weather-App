import React from 'react';
import { Calendar, Thermometer, Droplets } from 'lucide-react';
import { ForecastDay } from '../types/weather';
import { getWeatherIconUrl } from '../services/weatherApi';

interface ForecastDisplayProps {
  forecast: ForecastDay[];
}

const ForecastDisplay: React.FC<ForecastDisplayProps> = ({ forecast }) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    }
  };

  const formatDescription = (description: string) => {
    return description.charAt(0).toUpperCase() + description.slice(1);
  };

  if (forecast.length === 0) return null;

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 shadow-2xl border border-white/20">
      <div className="flex items-center space-x-2 mb-6">
        <Calendar className="w-6 h-6 text-blue-400" />
        <h2 className="text-xl font-semibold text-white">5-Day Forecast</h2>
      </div>

      <div className="space-y-4">
        {forecast.map((day, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all duration-200"
          >
            {/* Date */}
            <div className="flex-1">
              <div className="text-white font-medium">
                {formatDate(day.date)}
              </div>
              <div className="text-white/60 text-sm">
                {formatDescription(day.description)}
              </div>
            </div>

            {/* Weather Icon */}
            <div className="flex-shrink-0 mx-4">
              <img
                src={getWeatherIconUrl(day.icon)}
                alt={day.description}
                className="w-12 h-12 drop-shadow-lg"
              />
            </div>

            {/* Temperature Range */}
            <div className="flex items-center space-x-4 flex-shrink-0">
              <div className="flex items-center space-x-2">
                <Thermometer className="w-4 h-4 text-red-400" />
                <span className="text-white font-semibold">
                  {day.temperature.max}°
                </span>
                <span className="text-white/60">
                  {day.temperature.min}°
                </span>
              </div>
              
              <div className="flex items-center space-x-1">
                <Droplets className="w-4 h-4 text-blue-400" />
                <span className="text-white/80 text-sm">
                  {day.humidity}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastDisplay;