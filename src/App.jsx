import React, { useState, useEffect } from "react";

const API_KEY = "03e1a5c30751fb347bda9957c0e6f903";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

function App() {
  const [city, setCity] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(
        `${BASE_URL}/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      );
      if (!response.ok) throw new Error("City not found!");
      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather(city);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (city.trim()) fetchWeather(city.trim());
  };

  return (
    <div style={styles.container}>
      {/* Animated Clouds */}
      <div style={styles.cloud} />
      <div style={{ ...styles.cloud, top: "80px", left: "60%", animationDuration: "40s" }} />
      <div style={{ ...styles.cloud, top: "150px", left: "30%", animationDuration: "60s" }} />

      {/* Header */}
      <header style={styles.header}>
        <h1 style={styles.title}>🌤 Weather App</h1>
        <p style={styles.subtitle}>Check live weather anywhere</p>
      </header>

      {/* Search Bar */}
      <form onSubmit={handleSearch} style={styles.searchForm}>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          Search
        </button>
      </form>

      {/* Loading & Error */}
      {loading && <p style={styles.message}>Loading...</p>}
      {error && <p style={{ ...styles.message, color: "#ff4c4c" }}>{error}</p>}

      {/* Weather Card */}
      {weather && !loading && (
        <div style={styles.card}>
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
            alt="weather icon"
            style={{ width: "120px" }}
          />
          <h2 style={styles.city}>
            {weather.name}, {weather.sys.country}
          </h2>
          <p style={styles.temp}>{Math.round(weather.main.temp)}°C</p>
          <p style={styles.desc}>{weather.weather[0].description}</p>

          <div style={styles.details}>
            <div> Feels: {Math.round(weather.main.feels_like)}°C</div>
            <div> Humidity: {weather.main.humidity}%</div>
            <div> Wind: {weather.wind.speed} m/s</div>
            <div> Pressure: {weather.main.pressure} hPa</div>
            <div> Visibility: {(weather.visibility / 1000).toFixed(1)} km</div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to top, #67B26F, #4ca2cd)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "50px 20px",
    fontFamily: "'Poppins', sans-serif",
    overflow: "hidden",
    position: "relative",
    color: "#fff",
  },
  cloud: {
    position: "absolute",
    top: "50px",
    left: "-200px",
    width: "200px",
    height: "60px",
    background: "rgba(255,255,255,0.5)",
    borderRadius: "100px",
    filter: "blur(20px)",
    animation: "moveCloud 50s linear infinite",
  },
  header: { textAlign: "center", marginBottom: "40px", zIndex: 1 },
  title: { fontSize: "3rem", marginBottom: "10px" },
  subtitle: { fontSize: "1.2rem", color: "#f0f0f0" },
  searchForm: { display: "flex", gap: "10px", marginBottom: "40px", flexWrap: "wrap", zIndex: 1 },
  input: { padding: "12px 18px", borderRadius: "10px", border: "none", fontSize: "16px", outline: "none", width: "250px", boxShadow: "0 4px 12px rgba(0,0,0,0.2)" },
  button: { padding: "12px 25px", border: "none", borderRadius: "10px", background: "#ff8c00", color: "#fff", fontSize: "16px", fontWeight: "bold", cursor: "pointer", boxShadow: "0 4px 12px rgba(0,0,0,0.3)" },
  message: { color: "#fff", fontSize: "1.2rem", marginBottom: "20px", zIndex: 1 },
  card: { background: "rgba(255,255,255,0.2)", backdropFilter: "blur(15px)", borderRadius: "25px", padding: "40px", textAlign: "center", maxWidth: "400px", width: "90%", boxShadow: "0 8px 25px rgba(0,0,0,0.3)", color: "#fff", position: "relative", zIndex: 1 },
  city: { fontSize: "2rem", margin: "10px 0" },
  temp: { fontSize: "3rem", margin: "10px 0" },
  desc: { fontSize: "1.2rem", textTransform: "capitalize" },
  details: { marginTop: "25px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", fontSize: "1rem" },
};

export default App;
