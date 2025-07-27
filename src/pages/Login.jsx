import { useAuth } from '../contexts/AuthContext'
import { FcGoogle } from 'react-icons/fc'

export default function Login() {
  const { googleLogin } = useAuth()

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Welcome to SmartShelf</h2>
        <button onClick={googleLogin} className="google-login-btn">
          <FcGoogle className="google-icon" />
          Sign in with Google
        </button>
      </div>
    </div>
  )
}