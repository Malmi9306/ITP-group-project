import React, { useState, useEffect } from "react";
import axios from "axios";
import "./CropAdvisor.css";

function CropAdvisor() {
  const [cropName, setCropName] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [healthStatus, setHealthStatus] = useState("Checking...");

  useEffect(() => {
    const checkHealthStatus = async () => {
      try {
        const res = await axios.get("http://localhost:5000/crops/health");

        const data = await res.data;

        if (data.status === "healthy") {
          setHealthStatus("🟢 Healthy");
        } else {
          setHealthStatus("🔴 Unhealthy");
        }
      } catch (err) {
        setHealthStatus("🔴 Error");
      }
    };

    checkHealthStatus();
  }, []);

  const getCropInfo = async () => {
    if (!cropName.trim()) {
      setResult({ error: "Please enter a crop name." });
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("http://localhost:5000/crops/crop-info", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cropName }),
      });

      const data = await res.json();
      if (data.error) {
        setResult({ error: data.error });
      } else {
        setResult(data);
      }
    } catch (err) {
      setResult({ error: "Failed to fetch crop data. Please try again later." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cropadvisor-container">
      <div className="advisor-card">
        <div className="health-badge-wrapper">
          <span
            className={`health-badge ${
              healthStatus.includes("Healthy")
                ? "badge-green"
                : healthStatus.includes("Unhealthy") || healthStatus.includes("Error")
                ? "badge-red"
                : "badge-yellow"
            }`}
          >
            {healthStatus}
          </span>
        </div>

        <h1 className="page-title">🌾 AI Crop Advisor</h1>

        <div className="content-grid">
          <div className="input-box">
            <h2 className="box-title">Enter Crop Name</h2>
            <input
              type="text"
              placeholder="e.g., Tomato"
              value={cropName}
              onChange={(e) => setCropName(e.target.value)}
              className="text-input"
            />
            <button onClick={getCropInfo} disabled={loading} className="submit-btn">
              🌱 {loading ? "Generating..." : "Generate Info"}
            </button>
          </div>

          <div className="result-box">
            {loading && (
              <p className="loading">⏳ Generating crop info...</p>
            )}

            {result && result.error && (
              <p className="error">{result.error}</p>
            )}

            {result && !result.error && (
              <div className="result-content">
                {result.image_url ? (
                  <img
                    src={result.image_url}
                    alt={result.crop}
                    className="crop-image"
                  />
                ) : (
                  <p className="italic">No image available</p>
                )}

                <h2 className="result-title">{result.crop}</h2>
                <p><strong>💧 Water Requirement:</strong> {result.water_requirement}</p>
                <p><strong>🌱 Soil Type:</strong> {result.soil_type}</p>
                <p><strong>🌤️ Ideal Weather:</strong> {result.ideal_weather}</p>
                <p><strong>🌊 Soil Moisture:</strong> {result.soil_moisture}</p>

                <div>
                  <strong>📈 Growth Stages:</strong>
                  <ul>
                    {Array.isArray(result.growth_stages)
                      ? result.growth_stages.map((stage, i) => (
                          <li key={i}>{stage}</li>
                        ))
                      : <li>Not available</li>}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CropAdvisor;
