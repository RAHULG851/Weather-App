import React from 'react';
import { Cloud, Sun, CloudRain, Snowflake } from 'lucide-react';
import { useWeather } from './hooks/useWeather';
import SearchBar from './components/SearchBar';
import WeatherDisplay from './components/WeatherDisplay';
import ForecastDisplay from './components/ForecastDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import LastSearched from './components/LastSearched';

function App() {
  const {
    currentWeather,
    forecast,
    loading,
    error,
    lastSearchedCity,
    searchWeather,
    clearWeather,
  } = useWeather();

  const handleSearch = (city: string) => {
    searchWeather(city);
  };

  const handleRetry = () => {
    if (lastSearchedCity) {
      searchWeather(lastSearchedCity);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 opacity-10">
          <Cloud className="w-32 h-32 text-white animate-float" />
        </div>
        <div className="absolute top-40 right-20 opacity-10">
          <Sun className="w-24 h-24 text-yellow-300 animate-pulse" />
        </div>
        <div className="absolute bottom-32 left-1/4 opacity-10">
          <CloudRain className="w-28 h-28 text-blue-300 animate-bounce" />
        </div>
        <div className="absolute bottom-20 right-10 opacity-10">
          <Snowflake className="w-20 h-20 text-white animate-spin" />
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Cloud className="w-10 h-10 text-blue-300" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Weather App
            </h1>
            <Sun className="w-10 h-10 text-yellow-400" />
          </div>
          <p className="text-white/80 text-lg">
            Get real-time weather information for any city worldwide
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <SearchBar
            onSearch={handleSearch}
            loading={loading}
            placeholder="Enter city name (e.g., London, New York, Tokyo)"
          />
        </div>

        {/* Last Searched City */}
        {lastSearchedCity && !currentWeather && !loading && (
          <div className="max-w-2xl mx-auto">
            <LastSearched city={lastSearchedCity} onSearch={handleSearch} />
          </div>
        )}

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          {loading && <LoadingSpinner />}
          
          {error && (
            <ErrorMessage message={error} onRetry={handleRetry} />
          )}
          
          {currentWeather && !loading && (
            <div className="space-y-6">
              <WeatherDisplay weather={currentWeather} />
              {forecast.length > 0 && <ForecastDisplay forecast={forecast} />}
            </div>
          )}
          
          {!currentWeather && !loading && !error && (
            <div className="text-center py-12">
              <div className="bg-white/5 backdrop-blur-md rounded-3xl p-12 border border-white/10">
                <Cloud className="w-16 h-16 text-blue-300 mx-auto mb-6 animate-bounce" />
                <h2 className="text-2xl font-semibold text-white mb-4">
                  Welcome to Weather App
                </h2>
                <p className="text-white/70 text-lg mb-6">
                  Enter a city name above to get started with real-time weather information
                </p>
                <div className="flex flex-wrap justify-center gap-2 text-sm text-white/60">
                  <span className="bg-white/10 px-3 py-1 rounded-full">Current Weather</span>
                  <span className="bg-white/10 px-3 py-1 rounded-full">5-Day Forecast</span>
                  <span className="bg-white/10 px-3 py-1 rounded-full">Detailed Metrics</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;