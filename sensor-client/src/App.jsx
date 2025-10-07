import React, { useState } from "react";
import "./App.css";

function App() {
  const [sensorData, setSensorData] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [loading, setLoading] = useState(false);

  // Hàm fetch toàn bộ dữ liệu
  const fetchAll = () => {
    setLoading(true);
    fetch("http://localhost:5069/api/SensorInfo/GetAllInfo")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch all sensors");
        return res.json();
      })
      .then((data) => {
        setSensorData(Array.isArray(data) ? data : []);
      })
      .catch((err) => console.error("Fetch all error:", err))
      .finally(() => setLoading(false));
  };

  // Hàm fetch theo id
  const fetchById = (id) => {
    if (!id) return;
    setLoading(true);
    fetch(`http://localhost:5069/api/SensorInfo/GetInfo?id=${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Sensor not found");
        return res.json();
      })
      .then((data) => {
        setSensorData(Array.isArray(data) ? data : [data]);
      })
      .catch((err) => console.error("Fetch by id error:", err))
      .finally(() => setLoading(false));
  };

  return (
    <div className="container">
      <h1>Sensor Data</h1>

      <div className="controls">
        <button onClick={fetchAll}>🔄 Get All</button>

        <input
          type="number"
          placeholder="Enter ID..."
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
        />
        <button onClick={() => fetchById(selectedId)}>🔍 Get by ID</button>
      </div>

      {loading ? (
        <p className="loading">Loading sensor data...</p>
      ) : (
        <div className="grid">
          {sensorData.length > 0 ? (
            sensorData.map((item) => (
              <div className="card" key={item.id}>
                <h2>ID: {item.id}</h2>
                <p>🌡️ Temperature: {item.temperature}</p>
                <p>💧 Humidity: {item.humidity}</p>
              </div>
            ))
          ) : (
            <p>No data to display</p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
