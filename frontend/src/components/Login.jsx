import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../utils/axiosInstance';
import { API_PATHS } from "../utils/apiPath";
import { authStyles as styles } from "../assets/dummystyle";
import Input from "./Inputs";
import { UserContext } from "../context/UserContext";
import { validateEmail, validatePassword } from "../utils/helper";

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { updateUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (!validatePassword(password)) {
      setError('Password must be at least 8 characters long and include letters and numbers');
      return;
    }

    setError(null);

    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, { email, password });
      const { token } = response.data;

      if (token) {
        localStorage.setItem('token', token);
        updateUser(response.data);
        navigate('/dashboard');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Something went wrong. Please try again.');
    }
  };

  return (
   <div className={styles.authContainer}>
  <div className={styles.loginContainer}>
      <div className={styles.headerWrapper}>
        <h3 className={styles.loginTitle}>Welcome Back</h3>
        <p className={styles.subtitle}>
          Sign in to continue building amazing resumes
        </p>
      </div>

      <form onSubmit={handleLogin}>
        <Input
          value={email}
          onChange={({ target }) => setEmail(target.value)}
          label="Email"
          placeholder="email@domain.com"
          type="email"
        />

        <Input
          value={password}
          onChange={({ target }) => setPassword(target.value)}
          label="Password"
          placeholder="Min 8 characters"
          type="password"
        />

        {error && <div className={styles.errorMessage}>{error}</div>}

        <button type="submit" className={styles.loginSubmit}>
          Sign In
        </button>

        <p className={styles.switchText}>
          Don't have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/signup')}
            className={styles.loginSwitchButton}
          >
            Sign Up
          </button>
        </p>
      </form>
    </div>
    </div>
  );
};

export default Login;
