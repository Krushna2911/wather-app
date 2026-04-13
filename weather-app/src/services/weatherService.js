export async function getWeatherByCity(city) {
  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
  );
  const geoData = await geoRes.json();

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error(`City "${city}" not found. Please check the spelling.`);
  }

  const { latitude, longitude, name, country } = geoData.results[0];

  const weatherRes = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=relative_humidity_2m,apparent_temperature,visibility&timezone=auto`
  );
  const weatherData = await weatherRes.json();

  return {
    city: name,
    country,
    latitude,
    longitude,
    temperature: weatherData.current_weather.temperature,
    windspeed: weatherData.current_weather.windspeed,
    winddirection: weatherData.current_weather.winddirection,
    weathercode: weatherData.current_weather.weathercode,
    isDay: weatherData.current_weather.is_day,
    humidity: weatherData.hourly.relative_humidity_2m[0],
    feelsLike: weatherData.hourly.apparent_temperature[0],
    visibility: weatherData.hourly.visibility[0],
  };
}