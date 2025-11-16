import { useState } from "react";
import "./App.css";

function App() {
  const API_KEY = "2f4ed12008a7147dbf5aafc0788e1c63";

  // Andhra Pradesh districts
  const districts = [
    "Srikakulam", "Vizianagaram", "Visakhapatnam", "Anakapalli",
    "Alluri Sitarama Raju", "Parvathipuram Manyam", "Kakinada",
    "Konaseema", "East Godavari", "West Godavari", "Eluru",
    "Krishna", "NTR", "Guntur", "Palnadu", "Bapatla",
    "Prakasam", "Sri Potti Sriramulu Nellore", "Kurnool",
    "Nandyal", "YSR Kadapa", "Annamayya", "Chittoor", "Tirupati"
  ];

  const [searchText, setSearchText] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  // When user types, show suggestions
  const handleSearch = (value) => {
    setSearchText(value);

    if (value === "") {
      setSuggestions([]);
      return;
    }

    const result = districts.filter((d) =>
      d.toLowerCase().includes(value.toLowerCase())
    );

    setSuggestions(result);
  };

  // Fetch weather
  const getWeather = async (district) => {
    setLoading(true);
    setWeather(null);

    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        district + ", Andhra Pradesh, IN"
      )}&appid=${API_KEY}&units=metric`;

      const res = await fetch(url);
      const data = await res.json();

      setWeather(data);
    } catch (err) {
      console.error(err);
      setWeather({ cod: 500, message: "Network error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    /* IMPORTANT: .main wraps .card so background & centering CSS apply */
    <div className="main">
      <div className="card">
        <h1 className="title">🌤 AP Weather App</h1>

        <input
          className="input"
          type="text"
          placeholder="Enter district name"
          value={searchText}
          onChange={(e) => handleSearch(e.target.value)}
        />

        {suggestions.length > 0 && (
          <ul className="suggestions">
            {suggestions.map((dist, i) => (
              <li
                key={i}
                onClick={() => {
                  setSearchText(dist);
                  setSuggestions([]);
                  getWeather(dist);
                }}
              >
                {dist}
              </li>
            ))}
          </ul>
        )}

        {loading && <h2 className="loading">Loading...</h2>}

        {weather && weather.cod !== 200 && !loading && (
          <h2 className="error">❌ District not found</h2>
        )}

        {weather && weather.cod === 200 && (
          <>
            <img
              className="icon"
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather"
            />

            <h2 className="temp">{Math.round(weather.main.temp)}°C</h2>

            <div className="details">
              <p>🌡 Feels Like: {Math.round(weather.main.feels_like)}°C</p>
              <p>💧 Humidity: {weather.main.humidity}%</p>
              <p>🌬 Wind: {weather.wind.speed} m/s</p>
              <p>☁ Condition: {weather.weather[0].description}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
