
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Auth.css'

function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setMessage('Login interface working! Backend authentication is coming next.')
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <Link to="/" className="auth-brand">
          <span className="brand-icon">S</span>
          study<span>buddy</span>
        </Link>

        <div className="auth-heading">
          <span className="eyebrow">WELCOME BACK</span>
          <h1>Good to see you again.</h1>
          <p>Login to continue your learning journey.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            required
          />

          <label htmlFor="password">Password</label>

          <div className="password-input">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              required
              minLength={6}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <button type="submit" className="auth-submit">
            Log in <span>→</span>
          </button>

          {message && (
            <p className="auth-message">{message}</p>
          )}
        </form>

        <p className="auth-switch">
          Don't have an account?
          <Link to="/signup"> Sign up</Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to homepage
        </Link>

      </div>
    </div>
  )
}

export default Login
