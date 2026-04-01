import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './Dashboard.css';

export default function Dashboard() {
  const [selectedNode, setSelectedNode] = useState('All Nodes');
  const [nodes, setNodes] = useState([]); 
  const [telemetry, setTelemetry] = useState(null);
  const [history, setHistory] = useState([]);
  
  const navigate = useNavigate();

  const farmerName = localStorage.getItem('farmerFirstName') || 'Farmer'; 

  useEffect(() => {
    if (!localStorage.getItem('farmerId')) {
      navigate('/login');
    }
  }, [navigate]);
  
  const trendData = [
    { name: 'Mon', moisture: 42 },
    { name: 'Tue', moisture: 40 },
    { name: 'Wed', moisture: 35 },
    { name: 'Thu', moisture: 55 },
    { name: 'Fri', moisture: 50 },
    { name: 'Sat', moisture: 48 },
    { name: 'Sun', moisture: 45 },
  ];

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/nodes/')
      .then(response => setNodes(response.data))
      .catch(error => console.error("Error fetching nodes:", error));
  }, []);

useEffect(() => {
    if (selectedNode !== 'All Nodes') {
      axios.get(`http://127.0.0.1:8000/api/telemetry/${selectedNode}/`)
        .then(response => setTelemetry(response.data))
        .catch(error => {
          console.error("No telemetry found", error);
          setTelemetry(null);
        }); 
      axios.get(`http://127.0.0.1:8000/api/history/${selectedNode}/`)
        .then(response => setHistory(response.data))
        .catch(error => setHistory([]));
        
    } else {
      axios.get(`http://127.0.0.1:8000/api/telemetry/summary/`)
        .then(response => setTelemetry(response.data))
        .catch(error => {
          console.error("No summary found", error);
          setTelemetry(null);
        });
        
      setHistory([]); 
    }
  }, [selectedNode]);

  const renderInsights = () => {
    if (!telemetry) return <p>Select a node to view insights.</p>;

    const insights = [];

    if (telemetry.soil_moisture < 40) {
      insights.push(
        <div key="1" className="insight-alert medium-risk">
          <strong>Medium Risk:</strong> Soil moisture is low ({telemetry.soil_moisture}%). Irrigation recommended.
        </div>
      );
    } 
    else if (telemetry.soil_moisture >= 40 && telemetry.soil_moisture <= 60) {
      insights.push(
        <div key="2" className="insight-alert low-risk">
          <strong>Optimal:</strong> Moisture is sufficient ({telemetry.soil_moisture}%). Delay irrigation.
        </div>
      );
    }

    if (telemetry.soil_ph < 6.0) {
      insights.push(
        <div key="3" className="insight-alert medium-risk">
          <strong>Warning:</strong> Acidic soil detected (pH {telemetry.soil_ph}). Consider agricultural lime.
        </div>
      );
    }

    return insights;
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h2>Farm Overview</h2>
          <p>Welcome back, {farmerName}! Here is your live telemetry feed.</p>
        </div>
        
        <div className="header-actions" style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <button 
            style={{ padding: '8px 15px', background: '#ffebee', color: '#c62828', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
            onClick={() => {
              localStorage.clear();
              navigate('/login');
            }}
          >
            Log Out
          </button>
        </div>

          <div className="node-selector">
            <label htmlFor="node-select"><strong>View Node: </strong></label>
          <select 
            id="node-select" 
            value={selectedNode} 
            onChange={(e) => setSelectedNode(e.target.value)}
          >
            <option value="All Nodes">All Nodes</option>
            {nodes.map(node => (
              <option key={node.id} value={node.serial_number}>
                {node.serial_number}
              </option>
            ))}
          </select>
        </div>
      </header>

      <div className="summary-grid">
        <div className="card">
          <h3>Soil Moisture ({selectedNode})</h3>
          <p className="card-value">
             {telemetry ? `${telemetry.soil_moisture}%` : '--'}
          </p>
          <span className="status optimal">Optimal</span>
        </div>
        <div className="card">
          <h3>Soil Temp ({selectedNode})</h3>
          <p className="card-value">
            {telemetry ? `${telemetry.soil_temperature}°C` : '--'}
          </p>
          <span className="status optimal">Optimal</span>
        </div>
        <div className="card">
          <h3>Soil pH ({selectedNode})</h3>
          <p className="card-value">
            {telemetry ? telemetry.soil_ph : '--'}
          </p>
          <span className="status warning">Check Acid Levels</span>
        </div>
        <div className="card">
          <h3>Active Nodes</h3>
          <p className="card-value">{nodes.length} / {nodes.length}</p>
          <span className="status optimal">All Online</span>
        </div>
      </div>

<div className="main-panels">
        <div className="panel chart-panel">
          <h3>Moisture Trend (Last 7 Readings)</h3>
          <div style={{ width: '100%', height: 250, marginTop: '20px' }}>
            <ResponsiveContainer>
              <LineChart data={history}> 
                <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
                <XAxis dataKey="name" stroke="#888" />
                <YAxis stroke="#888" domain={['dataMin - 5', 'dataMax + 5']} />
                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                <Line type="monotone" dataKey="moisture" stroke="#2e7d32" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="panel insights-panel">
          <h3>Generated Insights</h3>
          {renderInsights()} 
        </div>
      </div>
    </div>
  );
}