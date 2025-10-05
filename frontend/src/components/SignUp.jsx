import React, { useState, useContext } from 'react';
import { authStyles as styles } from '../assets/dummystyle';
import { UserContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import { validateEmail, validatePassword } from '../utils/helper';
import axiosInstance from '../utils/axiosInstance';
import Input from './Inputs';

const SignUp = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { updateUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();

    if (!fullName) {
      setError('Please enter full name');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (!validatePassword(password)) {
      setError('Password must be at least 8 characters long and include letters and numbers');
      return;
    }

    setError('');

    try {
      const response = await axiosInstance.post('/auth/register', {
        name: fullName,
        email,
        password,
      });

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
  <div className={styles.signupContainer}>
        <div className={styles.headerWrapper}>
          <h3 className={styles.signupTitle}>Create Account</h3>
          <p className={styles.signupSubtitle}>Join thousands of professionals today</p>
        </div>

        <form onSubmit={handleSignUp} className={styles.signupForm}>
          <Input
            value={fullName}
            onChange={({ target }) => setFullName(target.value)}
            placeholder="Full Name"
            type="text"
          />
          <Input
            value={email}
            onChange={({ target }) => setEmail(target.value)}
            placeholder="example@domain.com"
            type="email"
          />
          <Input
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            placeholder="Min 8 characters"
            type="password"
          />

          {error && <div className={styles.errorMessage}>{error}</div>}

          <button type="submit" className={styles.signupSubmit}>
            Sign Up
          </button>
        </form>

        <p className={styles.switchText}>
          Already have an account?{' '}
          <button
            type="button"
            className={styles.signupSwitchButton}
            onClick={() => navigate('/login')}
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
