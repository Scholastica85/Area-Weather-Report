import React, { useState, useEffect } from "react";
import {
  Cloud,
  Sun,
  CloudRain,
  Wind,
  Droplets,
  Thermometer,
  MapPin,
  AlertCircle,
} from "lucide-react";

function Weather({ searchQuery, onLoadingChange }) {
  const apiKey = "098c269ba9a4d98f6db112f9d6d6429c";

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    onLoadingChange(true);
    setError(null);

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${searchQuery}&appid=${apiKey}&units=metric`,
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error("City not found");
        }
        return response.json();
      })
      .then((data) => {
        setWeather(data);
        setLoading(false);
        onLoadingChange(false);
      })
      .catch((err) => {
        setError(err.message);
        setWeather(null);
        setLoading(false);
        onLoadingChange(false);
      });
  }, [searchQuery, onLoadingChange]);

  const getWeatherIcon = (main) => {
    const m = main ? main.toLowerCase() : "";
    if (m.includes("clear")) return <Sun size={48} className="icon-sun" />;
    if (m.includes("rain") || m.includes("drizzle"))
      return <CloudRain size={48} className="icon-rain" />;
    return <Cloud size={48} className="icon-cloud" />;
  };

  return (
    <div className="weather-container">
      <div className="weather-display-area">
        {error && (
          <div className="error-message">
            <AlertCircle size={20} />
            <p>{error}</p>
          </div>
        )}

        {weather && !loading && (
          <div className="weather-content">
            <div className="weather-card">
              <div className="location-info">
                <MapPin size={16} />
                <span className="location-name">
                  {weather.name}, {weather.sys.country}
                </span>
              </div>

              <div className="temp-display">
                <h2 className="temp-value">{Math.round(weather.main.temp)}°</h2>
                <div className="temp-details">
                  <p className="weather-desc">
                    {weather.weather[0].description}
                  </p>
                  <p className="feels-like">
                    Feels like {Math.round(weather.main.feels_like)}°
                  </p>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-item">
                  <Droplets size={20} className="icon-humidity" />
                  <span className="stat-label">Humidity</span>
                  <span className="stat-value">{weather.main.humidity}%</span>
                </div>
                <div className="stat-item">
                  <Wind size={20} className="icon-wind" />
                  <span className="stat-label">Wind</span>
                  <span className="stat-value">{weather.wind.speed} m/s</span>
                </div>
                <div className="stat-item">
                  <Thermometer size={20} className="icon-precip" />
                  <span className="stat-label">Pressure</span>
                  <span className="stat-value">
                    {weather.main.pressure} hPa
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Weather;
