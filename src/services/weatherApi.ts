import axios from 'axios';
import { WeatherResponse, ForecastResponse, WeatherData, ForecastDay } from '../types/weather';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

if (!API_KEY) {
  console.error('OpenWeatherMap API key is not set. Please add VITE_OPENWEATHER_API_KEY to your .env file.');
}

const weatherApi = axios.create({
  baseURL: BASE_URL,
  params: {
    appid: API_KEY,
    units: 'metric',
  },
});

export const getWeatherByCity = async (city: string): Promise<WeatherData> => {
  if (!API_KEY) {
    throw new Error('API key is not configured. Please add your OpenWeatherMap API key to the .env file.');
  }

  try {
    const response = await weatherApi.get<WeatherResponse>('/weather', {
      params: { q: city },
    });

    const data = response.data;
    
    return {
      name: data.name,
      country: data.sys.country,
      temperature: Math.round(data.main.temp),
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      pressure: data.main.pressure,
      feelsLike: Math.round(data.main.feels_like),
      visibility: data.visibility / 1000, // Convert to km
      icon: data.weather[0].icon,
      main: data.weather[0].main,
    };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 404) {
        throw new Error('City not found. Please check the spelling and try again.');
      } else if (error.response?.status === 401) {
        throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
      } else if (error.response?.status === 429) {
        throw new Error('Too many requests. Please try again later.');
      }
    }
    throw new Error('Failed to fetch weather data. Please try again.');
  }
};

export const getForecastByCity = async (city: string): Promise<ForecastDay[]> => {
  if (!API_KEY) {
    throw new Error('API key is not configured. Please add your OpenWeatherMap API key to the .env file.');
  }

  try {
    const response = await weatherApi.get<ForecastResponse>('/forecast', {
      params: { q: city },
    });

    const data = response.data;
    
    // Group forecast data by day and get daily min/max temperatures
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const dailyForecasts = new Map<string, any>();
    
    data.list.forEach((item) => {
      const date = new Date(item.dt * 1000).toDateString();
      
      if (!dailyForecasts.has(date)) {
        dailyForecasts.set(date, {
          date,
          temperatures: [item.main.temp],
          description: item.weather[0].description,
          icon: item.weather[0].icon,
          humidity: item.main.humidity,
          main: item.weather[0].main,
        });
      } else {
        dailyForecasts.get(date).temperatures.push(item.main.temp);
      }
    });

    // Convert to array and calculate min/max for each day
    const forecastArray = Array.from(dailyForecasts.values())
      .slice(0, 5) // Get 5 days
      .map((day) => ({
        date: day.date,
        temperature: {
          min: Math.round(Math.min(...day.temperatures)),
          max: Math.round(Math.max(...day.temperatures)),
        },
        description: day.description,
        icon: day.icon,
        humidity: day.humidity,
        main: day.main,
      }));

    return forecastArray;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 404) {
        throw new Error('City not found. Please check the spelling and try again.');
      } else if (error.response?.status === 401) {
        throw new Error('Invalid API key. Please check your OpenWeatherMap API key.');
      }
    }
    throw new Error('Failed to fetch forecast data. Please try again.');
  }
};

export const getWeatherIconUrl = (icon: string): string => {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`;
};