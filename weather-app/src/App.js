import SearchBar    from './components/SearchBar';
import WeatherCard  from './components/WeatherCard';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';
import { useWeather } from './hooks/useWeather';

export default function App() {
  const { data, loading, error, fetchWeather } = useWeather();

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 to-blue-50 flex flex-col items-center px-4 py-16">

      <div className="text-center mb-10">
        <h1 className="text-4xl font-semibold text-gray-800">Weather App</h1>
        <p className="text-gray-500 mt-2 text-sm">Search any city for live weather</p>
      </div>

      <SearchBar onSearch={fetchWeather} loading={loading} />

      {loading && <LoadingSpinner />}
      {error   && <ErrorMessage message={error} />}
      {data    && <WeatherCard data={data} />}

    </div>
  );
}