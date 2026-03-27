import { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherDisplay from './components/WeatherDisplay';
import './App.css';

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

 
  const API_KEY = '9d4516cb64024d58bb8123723262603'; 
  const fetchWeather = async (city) => {
    setLoading(true);
    setError(null);
    try {
      
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(city + ', India')}`
      );

      if (!response.ok) {
        if (response.status === 400) {
          throw new Error('City not found. Please check the spelling and try again.');
        } else if (response.status === 401) {
          throw new Error('Invalid API key.');
        } else {
          throw new Error('Unable to fetch weather data. Please try again.');
        }
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className ="app">
      <div className ="app-container">
        <header className ="app-header">
          <h1> Weather Dashboard</h1>
          <p> Get real-time weather information for any city </p>
        </header>

        <SearchBar onSearch = {fetchWeather} loading={loading} />
        
        <WeatherDisplay weather = {weather} loading = {loading} error={error} />
      </div>
    </div>
  );
}

export default App;
