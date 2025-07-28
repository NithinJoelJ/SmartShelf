import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { FcGoogle } from 'react-icons/fc';
import userImage from '../assets/user.jpg';

export default function Login() {
  const { googleLogin } = useAuth();

  return (
    <div style={styles.wrapper}>
      <div style={styles.gradientBackground}></div>

      <div style={styles.loginCard}>
        <h1 style={styles.logo}>SmartShelf</h1>

        <img src={userImage} alt="User" style={styles.userImage} />

        <h2 style={styles.heading}>Smarter Grocery Management</h2>
        <p style={styles.description}>
          Sign in to get personalized alerts, expiry tracking, and real-time inventory powered by AI.
        </p>

        <button
          onClick={googleLogin}
          style={styles.googleButton}
          onMouseEnter={(e) => {
            e.target.style.boxShadow = '0 0 12px #4285F4';
            e.target.style.transform = 'scale(1.03)';
          }}
          onMouseLeave={(e) => {
            e.target.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.15)';
            e.target.style.transform = 'scale(1)';
          }}
        >
          <FcGoogle style={styles.googleIcon} />
          <span>Sign in with Google</span>
        </button>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    position: 'relative',
    minHeight: '100vh',
    background: 'linear-gradient(120deg, #f5f7fa, #e0eafc)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    padding: '2rem',
  },
  gradientBackground: {
    position: 'absolute',
    width: '150%',
    height: '150%',
    background: 'radial-gradient(circle at 30% 30%, #e0eafc 0%, transparent 70%), radial-gradient(circle at 70% 70%, #f5f7fa 0%, transparent 70%)',
    animation: 'float 8s ease-in-out infinite',
    zIndex: 0,
  },
  loginCard: {
    position: 'relative',
    backgroundColor: '#fff',
    padding: '3rem 2rem',
    borderRadius: '20px',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.1)',
    width: '100%',
    maxWidth: '400px',
    textAlign: 'center',
    zIndex: 1,
  },
  logo: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#6366f1',
    marginBottom: '1rem',
    fontFamily: 'sans-serif',
  },
  userImage: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    marginBottom: '20px',
    objectFit: 'cover',
    border: '2px solid #eee',
  },
  heading: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '0.5rem',
  },
  description: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '1.5rem',
    lineHeight: '1.6',
  },
  googleButton: {
    backgroundColor: '#fff',
    border: '1px solid #ddd',
    borderRadius: '30px',
    padding: '12px 20px',
    fontSize: '16px',
    fontWeight: '500',
    color: '#444',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    width: '100%',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.15)',
  },
  googleIcon: {
    fontSize: '20px',
  },
};