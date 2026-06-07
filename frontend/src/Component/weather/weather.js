import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../Component/user/AuthContext";
import farmBg from "../../assets/background.jpg"; // ⬅️ Import your image here

const WeatherDashboard = () => {
  const { userId } = useAuth();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [source, setSource] = useState("live");

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError(null);

        if (!userId) throw new Error("User not authenticated");

        const response = await axios.get(`http://localhost:5000/api/weather/${userId}`);
        if (!response.data?.weather) throw new Error("Invalid weather data format");

        setWeather(response.data.weather);
        setSource(response.data.source);
        setLastUpdated(new Date());
      } catch (err) {
        console.error("Weather fetch error:", err);
        setError(err.response?.data?.message || err.message || "Failed to fetch weather data");
        setWeather(null);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
    const interval = setInterval(fetchWeather, 600000); // refresh every 10 minutes
    return () => clearInterval(interval);
  }, [userId]);

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat relative p-6"
      style={{
        backgroundImage: `linear-gradient(to bottom right, rgba(187, 247, 208, 0.7), rgba(134, 239, 172, 0.7)), url(${farmBg})`,
      }}
    >
      <div className="max-w-lg w-full bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-10 text-center transform transition hover:scale-[1.02] hover:shadow-green-300/50">
        {loading ? (
          <h2 className="text-2xl font-bold text-green-800 animate-pulse">Loading weather...</h2>
        ) : error ? (
          <div className="space-y-4">
            <p className="text-red-600 font-medium">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-5 py-2 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition"
            >
              Retry
            </button>
          </div>
        ) : !weather ? (
          <p className="text-gray-600">No weather data available</p>
        ) : (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-green-800">
                {weather.city || "Farm"} Weather
              </h2>
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  source === "cache"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-green-100 text-green-700"
                }`}
              >
                {source}
              </span>
            </div>

            <div className="flex flex-col items-center gap-4">
              <img
                src={weather.icon}
                alt={weather.condition}
                className="w-24 h-24 drop-shadow-lg"
                onError={(e) => {
                  e.target.src = "https://openweathermap.org/img/wn/01d@2x.png";
                }}
              />
              <p className="text-5xl font-extrabold text-gray-900">{weather.temperature}</p>
              <p className="text-lg text-gray-600">{weather.condition}</p>
              <p className="text-sm text-gray-500">🌬 Wind: {weather.windSpeed}</p>
            </div>

            <div className="mt-6 text-sm text-gray-500 border-t pt-4">
              Last updated: {lastUpdated?.toLocaleTimeString()}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default WeatherDashboard;
