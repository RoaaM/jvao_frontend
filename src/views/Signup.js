import { createRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import '../styles/auth-forms.css';
import password from '../images/password.png';
import profile from '../images/profile.png';
import email from '../images/email.png';
import axios from 'axios';

export default function Signup() {
  const usernameRef = createRef();
  const emailRef = createRef();
  const passwordRef = createRef();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://127.0.0.1:8000/auth/register/', {
        username: usernameRef.current.value,
        email: emailRef.current.value,
        password: passwordRef.current.value
      });

      if (response.data.message === 'User created successfully') {
        // Store user data in localStorage
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('isAuthenticated', 'true');
        
        // Redirect to home page
        navigate('/');
      }
    } catch (error) {
      setError(error.response?.data?.error || 'Registration failed');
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
            <img src={email} alt="Email Icon" className="input-icon" />
            <input ref={emailRef} type="email" placeholder="EMAIL" required />
          </div>
          <div className="input-container">
            <img src={password} alt="Password Icon" className="input-icon" />
            <input ref={passwordRef} type="password" placeholder="PASSWORD" required />
          </div>
          <div className="register-container">
            <div className="login-link">
              <p className="message">Already have an account?</p>
              <p className="register"><Link className="register" to="/login">Login</Link></p>
            </div>
            <button className="button" type="submit" disabled={loading}>
              {loading ? 'Registering...' : 'Register'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
