import { useState, useEffect } from 'react';
import axios from 'axios';
import WeatherCard from './WeatherCard';
import { API_KEY, API_URL } from '../config';
import './WeatherApp.css';

const WeatherApp = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError('');
    
    try {
      const response = await axios.get(API_URL, {
        params: {
          q: cityName,
          appid: API_KEY,
          units: 'metric'
        }
      });
      
      setWeather(response.data);
    } catch (err) {
      setError('City not found! Try another city.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      fetchWeather(city.trim());
      setCity('');
    }
  };

  return (
    <div className="weather-app">
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name (ex: Chennai, London)"
            className="city-input"
          />
          <button type="submit" className="search-btn" disabled={loading}>
            {loading ? '🔄' : '🔍'}
          </button>
        </div>
      </form>

      <WeatherCard weather={weather} loading={loading} error={error} />
    </div>
  );
};

export default WeatherApp;
