import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css'; // We'll style this next!

export default function Login() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault(); 
    setError('');

    axios.post('http://127.0.0.1:8000/api/login/', { email: email })
      .then(response => {
        localStorage.setItem('farmerId', response.data.id);
        localStorage.setItem('farmerFirstName', response.data.first_name);
        
        navigate('/');
      })
      .catch(err => {
        setError('Login failed. Please check your email and try again.');
        console.error(err);
      });
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>FarmShield AI</h2>
        <p>Enter your registered email to access your telemetry.</p>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)}
              placeholder="farmer@example.com"
              required 
            />
          </div>
          
          <button type="submit" className="login-btn">Log In securely</button>
        </form>
      </div>
    </div>
  );
}