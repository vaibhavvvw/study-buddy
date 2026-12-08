
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Auth.css'

function Signup() {
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = (event) => {
    event.preventDefault()

    // Frontend demo: continue to profile setup
    navigate('/profile')
  }

  return (
    <div className="auth-page">
      <div className="auth-card">

        <Link to="/" className="auth-brand">
          <span className="brand-icon">S</span>
          study<span>buddy</span>
        </Link>

        <div className="auth-heading">
          <span className="eyebrow">GET STARTED</span>
          <h1>Find your study people.</h1>
          <p>Create your StudyBuddy student account.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <label htmlFor="name">Full name</label>
          <input
            id="name"
            type="text"
            placeholder="Enter your full name"
            required
            minLength={2}
          />

          <label htmlFor="email">College email</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            required
          />

          <label htmlFor="college">College name</label>
          <input
            id="college"
            type="text"
            placeholder="Enter your college name"
            required
          />

          <label htmlFor="password">Create password</label>

          <div className="password-input">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Minimum 8 characters"
              required
              minLength={8}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <button type="submit" className="auth-submit">
            Create account <span>→</span>
          </button>

        </form>

        <p className="auth-switch">
          Already have an account?
          <Link to="/login"> Log in</Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to homepage
        </Link>

      </div>
    </div>
  )
}

export default Signup
