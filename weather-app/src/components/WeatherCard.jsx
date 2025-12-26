const WeatherCard = ({ weather, loading, error }) => {
  if (loading) {
    return (
      <div className="weather-card loading">
        <div className="loader"></div>
        <p>Fetching weather data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="weather-card error">
        <div className="error-icon">🌤️</div>
        <h2>{error}</h2>
        <p>Enter a valid city name</p>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="weather-card welcome">
        <div className="welcome-icon">🌤️</div>
        <h2>Weather App</h2>
        <p>Enter a city name to get live weather data</p>
      </div>
    );
  }

  return (
    <div className="weather-card">
      <div className="city-info">
        <h1>{weather.name}, {weather.sys.country}</h1>
        <div className="temp">{Math.round(weather.main.temp - 273.15)}°C</div>
      </div>
      
      <div className="weather-details">
        <div className="detail-item">
          <span className="label">Condition</span>
          <span className="value">{weather.weather[0].main}</span>
        </div>
        <div className="detail-item">
          <span className="label">Humidity</span>
          <span className="value">{weather.main.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="label">Feels Like</span>
          <span className="value">{Math.round(weather.main.feels_like - 273.15)}°C</span>
        </div>
      </div>
      
      <div className="weather-icon">
        <img 
          src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} 
          alt={weather.weather[0].description}
        />
      </div>
    </div>
  );
};

export default WeatherCard;
