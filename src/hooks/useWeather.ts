import { useState, useEffect } from 'react';
import { WeatherData, ForecastDay } from '../types/weather';
import { getWeatherByCity, getForecastByCity } from '../services/weatherApi';

const LAST_CITY_KEY = 'weather-last-city';

export const useWeather = () => {
  const [currentWeather, setCurrentWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSearchedCity, setLastSearchedCity] = useState<string>('');

  // Load last searched city from localStorage on mount
  useEffect(() => {
    const savedCity = localStorage.getItem(LAST_CITY_KEY);
    if (savedCity) {
      setLastSearchedCity(savedCity);
      // Optionally auto-load weather for last searched city
      searchWeather(savedCity);
    }
  }, []);

  const searchWeather = async (city: string) => {
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Fetch both current weather and forecast
      const [weatherData, forecastData] = await Promise.all([
        getWeatherByCity(city),
        getForecastByCity(city),
      ]);

      setCurrentWeather(weatherData);
      setForecast(forecastData);
      
      // Save to localStorage
      localStorage.setItem(LAST_CITY_KEY, city);
      setLastSearchedCity(city);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      setCurrentWeather(null);
      setForecast([]);
    } finally {
      setLoading(false);
    }
  };

  const clearWeather = () => {
    setCurrentWeather(null);
    setForecast([]);
    setError(null);
    setLastSearchedCity('');
    localStorage.removeItem(LAST_CITY_KEY);
  };

  return {
    currentWeather,
    forecast,
    loading,
    error,
    lastSearchedCity,
    searchWeather,
    clearWeather,
  };
};