import { getWeatherDescription, getWeatherEmoji, getWindDirection } from '../utils/weatherHelpers';

export default function WeatherCard({ data }) {
  const { city, country, temperature, windspeed, winddirection,
          weathercode, humidity, feelsLike } = data;

  const description = getWeatherDescription(weathercode);
  const emoji       = getWeatherEmoji(weathercode);
  const windDir     = getWindDirection(winddirection);

  return (
    <div className="w-full max-w-xl mx-auto mt-6 bg-white rounded-2xl shadow-md overflow-hidden border border-gray-100">

      {/* Header */}
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 px-6 py-8 text-white text-center">
        <p className="text-sm font-medium opacity-80 uppercase tracking-widest mb-1">
          {city}, {country}
        </p>
        <div className="text-7xl my-2">{emoji}</div>
        <p className="text-6xl font-light">{temperature}°C</p>
        <p className="mt-2 text-base opacity-90">{description}</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 divide-x divide-gray-100 border-t border-gray-100">
        <Stat label="Feels like" value={`${feelsLike}°C`} />
        <Stat label="Humidity"   value={`${humidity}%`} />
        <Stat label="Wind"       value={`${windspeed} km/h ${windDir}`} />
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="flex flex-col items-center py-5 gap-1">
      <p className="text-xs text-gray-400 uppercase tracking-wider">{label}</p>
      <p className="text-lg font-medium text-gray-700">{value}</p>
    </div>
  );
}