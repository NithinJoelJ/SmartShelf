import { useAuth } from '../contexts/AuthContext';

export default function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="header-container">
      <div className="header-content">
        {/* Logo on the left */}
        <div className="logo">
          <i className="fas fa-leaf"></i>
          <span>SmartShelf</span>
        </div>

        {/* User profile on the right */}
        {user && (
          <div className="user-profile" onClick={logout}>
            <img 
              src={user.photoURL} 
              alt={user.displayName || 'User'} 
              className="profile-pic"
              title="Click to logout"
            />
          </div>
        )}
      </div>
    </header>
  );
}