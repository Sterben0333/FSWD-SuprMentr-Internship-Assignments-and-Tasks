import React from 'react';

const WeatherDisplay = ({ weather, loading, error }) => {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Fetching weather data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-icon">⚠️</p>
        <p className="error-message">{error}</p>
      </div>
    );
  }

  if (!weather) {
    return (
      <div className="empty-state">
        <p className="empty-icon">🌍</p>
        <p>Search for a city to see the weather</p>
      </div>
    );
  }

  return (
    <div className="weather-container">
      <div className="weather-header">
        <h2>{weather.location.name}, {weather.location.country}</h2>
        <p className="date">{weather.location.localtime}</p>
      </div>

      <div className="weather-main">
        <div className="temperature-section">
          <div className="temperature">{Math.round(weather.current.temp_c)}°C</div>
          <div className="weather-description">{weather.current.condition.text}</div>
        </div>
        <div className="weather-icon">
          <img
            src={"https:" + weather.current.condition.icon}
            alt={weather.current.condition.text}
          />
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Feels Like</span>
          <span className="detail-value">{Math.round(weather.current.feelslike_c)}°C</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{weather.current.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind Speed</span>
          <span className="detail-value">{weather.current.wind_kph} kph</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Pressure</span>
          <span className="detail-value">{weather.current.pressure_mb} hPa</span>
        </div>
      </div>

      <div className="weather-extra">
        <div className="extra-item">
          <span>UV Index: {weather.current.uv}</span>
          <span>Visibility: {weather.current.vis_km} km</span>
        </div>
        <div className="extra-item">
          <span>Cloud Coverage: {weather.current.cloud}%</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherDisplay;
