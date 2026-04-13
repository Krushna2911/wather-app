import { useState, useCallback } from 'react';
import { getWeatherByCity } from '../services/weatherService';

export function useWeather() {
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState(null);

  const fetchWeather = useCallback(async (city) => {
    if (!city.trim()) return;
    setLoading(true);
    setError(null);
    setData(null);
    try {
      const result = await getWeatherByCity(city);
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, fetchWeather };
}