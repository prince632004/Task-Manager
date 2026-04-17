import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, Lock } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', formData);
      localStorage.setItem('token', res.data.token);
      window.location.href = '/dashboard';
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="auth-container">
      <div className="glass-panel auth-form animate-fade-in">
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Join us and start organizing your tasks</p>

        {error && <div style={{ color: '#ef4444', marginBottom: '15px', textAlign: 'center' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">Full Name</label>
            <div style={{ position: 'relative' }}>
               <User size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: '#a0a5cc' }} />
              <input 
                type="text" 
                name="name" 
                className="input-field" 
                style={{ paddingLeft: '40px' }}
                placeholder="Enter your full name"
                value={formData.name} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Email</label>
            <div style={{ position: 'relative' }}>
               <Mail size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: '#a0a5cc' }} />
              <input 
                type="email" 
                name="email" 
                className="input-field" 
                style={{ paddingLeft: '40px' }}
                placeholder="Enter your email"
                value={formData.email} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Password</label>
            <div style={{ position: 'relative' }}>
               <Lock size={18} style={{ position: 'absolute', left: '12px', top: '14px', color: '#a0a5cc' }} />
              <input 
                type="password" 
                name="password" 
                className="input-field" 
                style={{ paddingLeft: '40px' }}
                placeholder="Create a password"
                value={formData.password} 
                onChange={handleChange} 
                required 
              />
            </div>
          </div>

          <button type="submit" className="btn" style={{ width: '100%', marginTop: '10px' }}>
            Register
          </button>
        </form>

        <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '0.9rem' }}>
          <span style={{ color: '#a0a5cc' }}>Already have an account?</span>
          <Link to="/login" className="auth-link">Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
