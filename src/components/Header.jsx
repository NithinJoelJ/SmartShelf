import { useAuth } from '../contexts/AuthContext';
import userImage from '../assets/user.jpg'; // Importing the static image

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header style={styles.header}>
      <div style={styles.logo}>SmartShelf</div>

      {user && (
        <div
          style={styles.avatarContainer}
          onClick={logout}
          title="Click to logout"
        >
          <img
            src={userImage}
            alt="User"
            style={styles.profileAvatar}
          />
        </div>
      )}
    </header>
  );
}

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem',
    backgroundColor: 'white',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  logo: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#6C63FF'
  },
  avatarContainer: {
    width: '40px',
    height: '40px',
    cursor: 'pointer',
    transition: 'all 0.3s'
  },
  profileAvatar: {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    objectFit: 'cover',
    border: '2px solid #6C63FF'
  }
};