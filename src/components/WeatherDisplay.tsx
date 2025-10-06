import React from 'react';
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Eye, 
  Gauge,
  MapPin,
  Calendar
} from 'lucide-react';
import { WeatherData } from '../types/weather';
import { getWeatherIconUrl } from '../services/weatherApi';

interface WeatherDisplayProps {
  weather: WeatherData;
}

const WeatherDisplay: React.FC<WeatherDisplayProps> = ({ weather }) => {
  const formatDescription = (description: string) => {
    return description.charAt(0).toUpperCase() + description.slice(1);
  };

  const getCurrentDate = () => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/20">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center space-x-2 text-white/80 mb-1">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{weather.name}, {weather.country}</span>
          </div>
          <div className="flex items-center space-x-2 text-white/60">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">{getCurrentDate()}</span>
          </div>
        </div>
        <div className="text-right">
          <img
            src={getWeatherIconUrl(weather.icon)}
            alt={weather.description}
            className="w-16 h-16 drop-shadow-lg"
          />
        </div>
      </div>

      {/* Main Temperature */}
      <div className="text-center mb-8">
        <div className="text-6xl md:text-7xl font-light text-white mb-2">
          {weather.temperature}°
        </div>
        <div className="text-xl text-white/80 mb-2">
          {formatDescription(weather.description)}
        </div>
        <div className="text-white/60">
          Feels like {weather.feelsLike}°C
        </div>
      </div>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="bg-white/5 rounded-2xl p-4 text-center">
          <Droplets className="w-6 h-6 text-blue-400 mx-auto mb-2" />
          <div className="text-white/60 text-sm mb-1">Humidity</div>
          <div className="text-white text-lg font-semibold">{weather.humidity}%</div>
        </div>

        <div className="bg-white/5 rounded-2xl p-4 text-center">
          <Wind className="w-6 h-6 text-green-400 mx-auto mb-2" />
          <div className="text-white/60 text-sm mb-1">Wind Speed</div>
          <div className="text-white text-lg font-semibold">{weather.windSpeed} m/s</div>
        </div>

        <div className="bg-white/5 rounded-2xl p-4 text-center">
          <Gauge className="w-6 h-6 text-purple-400 mx-auto mb-2" />
          <div className="text-white/60 text-sm mb-1">Pressure</div>
          <div className="text-white text-lg font-semibold">{weather.pressure} hPa</div>
        </div>

        <div className="bg-white/5 rounded-2xl p-4 text-center">
          <Eye className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
          <div className="text-white/60 text-sm mb-1">Visibility</div>
          <div className="text-white text-lg font-semibold">{weather.visibility} km</div>
        </div>

        <div className="bg-white/5 rounded-2xl p-4 text-center">
          <Thermometer className="w-6 h-6 text-red-400 mx-auto mb-2" />
          <div className="text-white/60 text-sm mb-1">Feels Like</div>
          <div className="text-white text-lg font-semibold">{weather.feelsLike}°C</div>
        </div>

        <div className="bg-white/5 rounded-2xl p-4 text-center">
          <div className="w-6 h-6 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mx-auto mb-2"></div>
          <div className="text-white/60 text-sm mb-1">Condition</div>
          <div className="text-white text-sm font-semibold">{weather.main}</div>
        </div>
      </div>
    </div>
  );
};

export default WeatherDisplay;