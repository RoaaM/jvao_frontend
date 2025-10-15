import { Link, useNavigate } from "react-router-dom";
import { createRef, useState } from "react";
import '../styles/auth-forms.css';
import password from '../images/password.png';
import profile from '../images/profile.png';
import axios from 'axios';

export default function Login() {
  const usernameRef = createRef();
  const passwordRef = createRef();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://127.0.0.1:8000/auth/login/', {
        username: usernameRef.current.value,
        password: passwordRef.current.value
      });

      if (response.data.message === 'Login successful') {
        // Store user data in localStorage
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('isAuthenticated', 'true');
        
        // Redirect to home page
        navigate('/');
      }
    } catch (error) {
      setError(error.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-signup-form">
      <div className="form">
        <form onSubmit={handleSubmit} className="center-form">
          {error && <div className="error-message">{error}</div>}
          
          <div className="input-container">
            <img src={profile} alt="Username Icon" className="input-icon" />
            <input ref={usernameRef} type="text" placeholder="USERNAME" required />
          </div>
          <div className="input-container">
            <img src={password} alt="Password Icon" className="input-icon" />
            <input ref={passwordRef} type="password" placeholder="PASSWORD" required />
          </div>
          <div className="button-message-container">
            <div className="signup-link">
                <p className="message">
                Don't have an account?
                </p>
                <p className="register"> <Link className="register" to="/signup">Register</Link></p>
            </div>
            <button className="button" type="submit" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
