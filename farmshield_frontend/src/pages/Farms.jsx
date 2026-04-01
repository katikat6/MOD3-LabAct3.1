import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import './Farms.css'; 

export default function Farms() {
  const [farms, setFarms] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/farms/')
      .then(response => setFarms(response.data))
      .catch(error => console.error("Error fetching farms:", error));
  }, []);

  return (
    <div className="farms-container">
      <header className="farms-header">
        <h2>My Managed Farms</h2>
        <p>Overview of all registered agricultural plots in the FarmShield system.</p>
      </header>

      <div className="farms-grid">
        {farms.length > 0 ? (
          farms.map(farm => (
            <div className="farm-card" key={farm.id}>
              <div className="farm-card-header">
                <h3>{farm.farm_name}</h3>
                <span className="status optimal">Active</span>
              </div>
              
              <div className="farm-card-body">
                <p><strong>Planted Crops:</strong> {farm.crop_type_list_text}</p>
                <p><strong>Total Area:</strong> {farm.area_size} Hectares</p>
                <p><strong>GPS Coordinates:</strong> <br/> <span className="coords">{farm.location_coordinates}</span></p>
              </div>
              
              <div className="farm-card-footer">
                <button 
                  className="view-btn" 
                  onClick={() => navigate('/')}
                >
                  View Live Sensors
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="no-farms">
            <p>No farms found. Make sure you generated farm data in your Django database!</p>
          </div>
        )}
      </div>
    </div>
  );
}