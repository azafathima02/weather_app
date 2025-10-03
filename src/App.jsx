import React, { useState, useEffect } from "react";

const API_KEY = "03e1a5c30751fb347bda9957c0e6f903";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

function App() {
  const [city, setCity] = useState(""); 
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false); 

  const fetchWeather = async (cityName) => {
    if (!cityName) return;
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
      setWeather(null); 
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (city.trim()) {
      setHasSearched(true); 
      fetchWeather(city.trim());
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "'Poppins', sans-serif",
        padding: "50px 20px",
      }}
    >
      {/* Header */}
      <header style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "3rem", color: "#0b0a0aff", marginBottom: "10px" }}>
          Weather App
        </h1>
        <p style={{ fontSize: "1.2rem", color: "#090909ff" }}>
          Check real-time weather 
        </p>
      </header>

      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "40px",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
          style={{
            padding: "12px 18px",
            borderRadius: "10px",
            border: "none",
            fontSize: "16px",
            outline: "none",
            width: "250px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "12px 25px",
            border: "none",
            borderRadius: "10px",
            background: "#ff8c00",
            color: "#fff",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          }}
        >
          Search
        </button>
      </form>

      {/* Loading & Error */}
      {loading && <p style={{ color: "#fff" }}>Loading...</p>}
      {error && hasSearched && (
        <p style={{ color: "#ff4c4c", fontWeight: "bold" }}>{error}</p>
      )}

      {/* Weather Card */}
      {weather && !loading && (
        <div
          style={{
            background: "rgba(255, 255, 255, 0.2)",
            backdropFilter: "blur(15px)",
            borderRadius: "25px",
            padding: "40px",
            textAlign: "center",
            maxWidth: "400px",
            width: "90%",
            boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
            color: "#010101ff",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Weather Icon */}
          <img
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
            alt="weather icon"
            style={{ width: "120px", marginBottom: "10px" }}
          />

          <h2 style={{ fontSize: "2rem", margin: "10px 0" }}>
            {weather.name}, {weather.sys.country}
          </h2>
          <p style={{ fontSize: "3rem", margin: "10px 0" }}>
            {Math.round(weather.main.temp)}°C
          </p>
          <p style={{ fontSize: "1.2rem", textTransform: "capitalize" }}>
            {weather.weather[0].description}
          </p>

          {/* Extra Details */}
          <div
            style={{
              marginTop: "25px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "15px",
              fontSize: "1rem",
            }}
          >
            <div> Feels: {Math.round(weather.main.feels_like)}°C</div>
            <div> Humidity: {weather.main.humidity}%</div>
            <div> Wind: {weather.wind.speed} m/s</div>
            <div> Pressure: {weather.main.pressure} hPa</div>
            <div> Visibility: {(weather.visibility / 1000).toFixed(1)} km</div>
          </div>

          {/* Decorative Clouds */}
          <div
            style={{
              position: "absolute",
              top: "-20px",
              right: "-20px",
              width: "120px",
              height: "120px",
              background: "rgba(255,255,255,0.15)",
              borderRadius: "50%",
              filter: "blur(20px)",
              zIndex: 0,
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: "-30px",
              left: "-30px",
              width: "150px",
              height: "150px",
              background: "rgba(255,255,255,0.15)",
              borderRadius: "50%",
              filter: "blur(25px)",
              zIndex: 0,
            }}
          />
        </div>
      )}
    </div>
  );
}

export default App;
