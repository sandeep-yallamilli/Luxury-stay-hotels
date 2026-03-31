import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useHotel } from '../context/useHotel';
import {
  FiStar, FiMail, FiLock, FiUser, FiEye, FiEyeOff,
  FiSun, FiMoon, FiArrowRight
} from 'react-icons/fi';
import { FaGoogle, FaMicrosoft } from 'react-icons/fa';

export default function SignUpPage() {
  const { register, theme, toggleTheme } = useHotel();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [agreeTerms, setAgreeTerms] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match';
    if (!agreeTerms) newErrors.terms = 'You must agree to the terms';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setTimeout(() => {
      register({ name: formData.name, email: formData.email });
      navigate('/');
      setLoading(false);
    }, 800);
  };

  const handleSocialSignup = (provider) => {
    console.log(`Signing up with ${provider}`);
    register({ name: 'Demo User', email: 'demo@luxestay.com' });
  };

  return (
    <div className="login-wave-container">
      {/* Animated Wave Background */}
      <div className="wave-bg">
        <svg className="wave-svg" viewBox="0 0 1440 800" preserveAspectRatio="none">
          <path fill="rgba(59,130,246,0.1)" d="M0,192L48,197.3C96,203,192,213,288,208C384,203,480,181,576,186.7C672,192,768,224,864,234.7C960,245,1056,235,1152,208C1248,181,1344,139,1392,117.3L1440,96L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z" />
          <path fill="rgba(139,92,246,0.1)" d="M0,352L48,341.3C96,331,192,309,288,309.3C384,309,480,331,576,341.3C672,352,768,352,864,336C960,320,1056,288,1152,282.7C1248,277,1344,299,1392,309.3L1440,320L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z" />
          <path fill="rgba(236,72,153,0.1)" d="M0,512L48,506.7C96,501,192,491,288,490.7C384,491,480,501,576,506.7C672,512,768,512,864,501.3C960,491,1056,469,1152,464C1248,459,1344,469,1392,474.7L1440,480L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z" />
        </svg>
      </div>

      {/* Theme Toggle */}
      <button className="login-wave-theme-toggle" onClick={toggleTheme}>
        {theme === 'dark' ? <FiSun /> : <FiMoon />}
      </button>

      {/* Main Card */}
      <div className="login-wave-card">
        <div className="login-wave-header">
          <div className="login-wave-logo">
            <FiStar />
            <span>LuxeStay</span>
          </div>
          <h2>Create account</h2>
          <p>Join us and start managing your hotel empire</p>
        </div>

        <form onSubmit={handleSubmit} className="login-wave-form">
          {/* Name Field */}
          <div className="wave-input-group">
            <div className={`wave-input-wrapper ${errors.name ? 'error' : ''}`}>
              <FiUser className="wave-input-icon" />
              <input
                type="text"
                id="wave-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder=" "
              />
              <label htmlFor="wave-name">Full name</label>
            </div>
            {errors.name && <span className="wave-error">{errors.name}</span>}
          </div>

          {/* Email Field */}
          <div className="wave-input-group">
            <div className={`wave-input-wrapper ${errors.email ? 'error' : ''}`}>
              <FiMail className="wave-input-icon" />
              <input
                type="email"
                id="wave-email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder=" "
              />
              <label htmlFor="wave-email">Email address</label>
            </div>
            {errors.email && <span className="wave-error">{errors.email}</span>}
          </div>

          {/* Password Field */}
          <div className="wave-input-group">
            <div className={`wave-input-wrapper ${errors.password ? 'error' : ''}`}>
              <FiLock className="wave-input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                id="wave-password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder=" "
              />
              <label htmlFor="wave-password">Password</label>
              <button
                type="button"
                className="wave-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
            {errors.password && <span className="wave-error">{errors.password}</span>}
          </div>

          {/* Confirm Password Field */}
          <div className="wave-input-group">
            <div className={`wave-input-wrapper ${errors.confirmPassword ? 'error' : ''}`}>
              <FiLock className="wave-input-icon" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                id="wave-confirm-password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder=" "
              />
              <label htmlFor="wave-confirm-password">Confirm password</label>
              <button
                type="button"
                className="wave-password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
            {errors.confirmPassword && <span className="wave-error">{errors.confirmPassword}</span>}
          </div>

          {/* Terms & Conditions */}
          <div className="wave-options">
            <label className="wave-checkbox">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
              />
              <span>I agree to the <Link to="/terms" className="wave-terms-link">Terms of Service</Link> and <Link to="/privacy" className="wave-terms-link">Privacy Policy</Link></span>
            </label>
          </div>
          {errors.terms && <span className="wave-error">{errors.terms}</span>}

          {/* Sign Up Button */}
          <button type="submit" className="wave-login-btn" disabled={loading}>
            {loading ? (
              <span className="wave-spinner">
                <span className="wave-spinner-circle"></span>
                Creating account...
              </span>
            ) : (
              <>
                Sign up
                <FiArrowRight />
              </>
            )}
          </button>
        </form>

        {/* Social Signup */}
        <div className="wave-social">
          <div className="wave-divider">
            <span>or</span>
          </div>
          <div className="wave-social-buttons">
            <button onClick={() => handleSocialSignup('Google')} className="wave-social-btn google">
              <FaGoogle />
              <span>Google</span>
            </button>
            <button onClick={() => handleSocialSignup('Microsoft')} className="wave-social-btn microsoft">
              <FaMicrosoft />
              <span>Microsoft</span>
            </button>
          </div>
        </div>

        {/* Switch to Login */}
        <div className="wave-signup">
          <p>
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}