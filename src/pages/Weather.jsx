import { useState } from "react";

export default function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "fd2cb18a09ae99413ce5a5e5582cab49";

  const getWeather = async (e) => {
    // Prevent page refresh since we are using a form
    if (e) e.preventDefault();
    
    // Validation: Don't search if the input is empty
    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    // Reset UI states
    setError("");
    setData(null);
    setLoading(true);

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      
      const result = await res.json();

      if (res.ok) {
        setData(result);
      } else {
        // Handles 404 (City not found)
        setError("City not found. Please check your spelling.");
      }
    } catch {
      // Handles network errors and fixes the 'err' is defined but never used warning
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '40px 20px', textAlign: 'center' }}>
      <h2 style={{ color: 'var(--text-h)', marginBottom: '20px' }}>Weather Updates</h2>
      
      {/* WRAP IN FORM: This allows the 'Enter' key to work automatically 
      */}
      <form onSubmit={getWeather} style={{ marginBottom: '30px' }}>
        <input 
          type="text" 
          value={city}
          placeholder="Enter city (e.g. Dhemaji)" 
          style={{ 
            padding: '10px 15px', 
            borderRadius: '6px', 
            border: '1px solid var(--border)',
            background: 'var(--bg)',
            color: 'var(--text-h)',
            width: '250px'
          }}
          onChange={(e) => setCity(e.target.value)}
        />
        <button 
          type="submit"
          disabled={loading}
          style={{ 
            marginLeft: '10px', 
            padding: '10px 20px', 
            backgroundColor: 'var(--accent)', 
            color: 'white', 
            border: 'none', 
            borderRadius: '6px',
            cursor: loading ? 'not-allowed' : 'pointer',
            opacity: loading ? 0.7 : 1
          }}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <p style={{ 
          color: '#ff4d4d', 
          backgroundColor: 'rgba(255, 77, 77, 0.1)', 
          padding: '10px', 
          borderRadius: '6px',
          display: 'inline-block'
        }}>
          {error}
        </p>
      )}

      {/* Weather Result Card */}
      {data && (
        <div style={{ 
          marginTop: '10px', 
          padding: '25px', 
          border: '1px solid var(--border)', 
          borderRadius: '12px',
          display: 'inline-block',
          backgroundColor: 'var(--accent-bg)',
          boxShadow: 'var(--shadow)',
          minWidth: '280px'
        }}>
          <h3 style={{ margin: '0 0 15px 0', color: 'var(--text-h)', fontSize: '24px' }}>
            {data.name}, {data.sys.country}
          </h3>
          
          <div style={{ fontSize: '18px', lineHeight: '2' }}>
            <p style={{ margin: 0 }}>
              <span style={{ fontSize: '32px', fontWeight: 'bold', color: 'var(--accent)' }}>
                {Math.round(data.main.temp)}°C
              </span>
            </p>
            <p style={{ margin: 0, textTransform: 'capitalize' }}>
              <strong>Condition:</strong> {data.weather[0].description}
            </p>
            <p style={{ margin: 0 }}>
              <strong>Humidity:</strong> {data.main.humidity}%
            </p>
            <p style={{ margin: 0 }}>
              <strong>Wind:</strong> {data.wind.speed} m/s
            </p>
          </div>
        </div>
      )}
    </div>
  );
}