
import React, { useState, useEffect } from 'react';
import './Weather.css';

const API_KEY = import.meta.env.VITE_APP_ID;
const DEFAULT_CITY = 'London';

const Weather = ({ city = DEFAULT_CITY }) => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );
        if (!res.ok) throw new Error('City not found');
        const data = await res.json();
        setWeather(data);
      } catch (err) {
        setError(err.message);
        setWeather(null);
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, [city]);

  if (loading) return <div style={{ color: '#fff', textAlign: 'center' }}>Loading...</div>;
  if (error) return <div style={{ color: 'red', textAlign: 'center' }}>{error}</div>;
  if (!weather) return null;

  // Local icon logic
  const weatherMain = weather.weather[0].main.toLowerCase();
  let localIcon = '/assets/clear.png';
  if (weatherMain.includes('cloud')) localIcon = '/assets/cloud.png';
  else if (weatherMain.includes('rain')) localIcon = '/assets/rain.png';
  else if (weatherMain.includes('drizzle')) localIcon = '/assets/drizzle.png';
  else if (weatherMain.includes('snow')) localIcon = '/assets/snow.png';
  else if (weatherMain.includes('mist') || weatherMain.includes('fog')) localIcon = '/assets/cloud.png';

  return (
    <div style={{ width: 350, borderRadius: 20, background: 'linear-gradient(135deg, #3b2fda 0%, #4f5bd5 100%)', boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)', padding: '2.5rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Weather Icon */}
      <div style={{ margin: '24px 0' }}>
        <img src={localIcon} alt={weather.weather[0].main} style={{ width: 80, height: 80 }} />
      </div>
      {/* Temperature */}
      <div style={{ color: '#fff', fontSize: 64, fontWeight: 500, lineHeight: 1 }}>
        {Math.round(weather.main.temp)}<sup style={{ fontSize: 32, verticalAlign: 'super' }}>o</sup>c
      </div>
      {/* City Name */}
      <div style={{ color: '#fff', fontSize: 36, fontWeight: 400, marginBottom: 32 }}>
        {weather.name}
      </div>
      {/* Humidity & Wind */}
      <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', marginTop: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <img src="/assets/humidity.png" alt="humidity" style={{ width: 32, marginBottom: 4 }} />
          <div style={{ color: '#fff', fontSize: 20, fontWeight: 500 }}>{weather.main.humidity} %</div>
          <div style={{ color: '#d1cbe7', fontSize: 16 }}>Humidity</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <img src="/assets/wind.png" alt="wind" style={{ width: 32, marginBottom: 4 }} />
          <div style={{ color: '#fff', fontSize: 20, fontWeight: 500 }}>{weather.wind.speed} Km/h</div>
          <div style={{ color: '#d1cbe7', fontSize: 16 }}>Wind Speed</div>
        </div>
      </div>
    </div>
  );
};

export default Weather;
