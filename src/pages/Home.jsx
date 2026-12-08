
import { useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="app" id="top">

      {/* Navigation */}
      <header className="navbar">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-icon">S</span>
          <span>study<span className="brand-highlight">buddy</span></span>
        </Link>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          <a href="#how-it-works" onClick={closeMenu}>
            How it works
          </a>

          <a href="#features" onClick={closeMenu}>
            Features
          </a>

          <a href="#about" onClick={closeMenu}>
            About
          </a>

          <Link to="/login" className="login-link" onClick={closeMenu}>
            Log in
          </Link>

          <Link to="/signup" className="nav-button" onClick={closeMenu}>
            Get started <span>↗</span>
          </Link>
        </nav>
      </header>

      <main>

        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-content">

            <div className="announcement">
              <span className="announcement-dot"></span>
              YOUR NEXT STUDY PARTNER IS HERE
              <span>→</span>
            </div>

            <h1>
              Better together.
              <br />
              <span>Smarter forever.</span>
            </h1>

            <p className="hero-description">
              Finding the right study partner shouldn't be difficult.
              Connect with students who share your subjects, schedule
              and learning goals.
            </p>

            <div className="hero-actions">
              <Link to="/signup" className="primary-button">
                Find your study buddy <span>↗</span>
              </Link>

              <a href="#how-it-works" className="secondary-button">
                Explore how it works <span>↓</span>
              </a>
            </div>

            <div className="hero-trust">
              <div className="avatar-stack">
                <span>R</span>
                <span>A</span>
                <span>S</span>
                <span>P</span>
              </div>

              <div>
                <strong>Study smarter together</strong>
                <p>Connect. Collaborate. Grow.</p>
              </div>
            </div>

          </div>

          {/* Matching Preview */}
          <div className="hero-visual">

            <div className="visual-decoration decoration-one"></div>
            <div className="visual-decoration decoration-two"></div>

            <div className="match-card">

              <div className="match-card-top">
                <span className="online-status">
                  <span></span> STUDY PARTNER FOUND
                </span>
                <span className="more-icon">•••</span>
              </div>

              <div className="profile-avatar">👩🏻‍💻</div>

              <h3>Sarah Mitchell</h3>

              <p className="profile-subtitle">
                Computer Science · 2nd Year
              </p>

              <div className="compatibility">
                <div className="compatibility-info">
                  <span>Compatibility</span>
                  <strong>92%</strong>
                </div>

                <div className="progress-track">
                  <div className="progress-fill"></div>
                </div>
              </div>

              <div className="profile-tags">
                <span>Data Structures</span>
                <span>DBMS</span>
                <span>Algorithms</span>
              </div>

              <div className="schedule-box">
                <span className="schedule-icon">◷</span>

                <div>
                  <strong>Compatible schedules</strong>
                  <p>Available evenings · 5–8 PM</p>
                </div>
              </div>

              <div className="match-actions">
                <button className="skip-button" aria-label="Skip">
                  ✕
                </button>

                <button className="like-button" aria-label="Like">
                  ♥
                </button>
              </div>

              <p className="swipe-caption">
                Your next study partner awaits
              </p>
            </div>

            <div className="floating-card floating-top">
              <span>✦</span>
              <div>
                <strong>92% Match</strong>
                <p>Great compatibility!</p>
              </div>
            </div>

            <div className="floating-card floating-bottom">
              <span>✓</span>
              <div>
                <strong>Same subjects</strong>
                <p>Perfect study connection</p>
              </div>
            </div>

          </div>
        </section>

        {/* Statistics */}
        <section className="stats-section">
          <div className="stat">
            <strong>01</strong>
            <span>Find your people</span>
          </div>

          <div className="stat-divider"></div>

          <div className="stat">
            <strong>02</strong>
            <span>Match your schedules</span>
          </div>

          <div className="stat-divider"></div>

          <div className="stat">
            <strong>03</strong>
            <span>Learn together</span>
          </div>
        </section>

        {/* How it Works */}
        <section className="how-section" id="how-it-works">

          <div className="section-heading">
            <span className="eyebrow">SIMPLE PROCESS</span>

            <h2>
              Three steps. One <span>better way</span> to learn.
            </h2>

            <p>
              No more searching through random groups.
              Find students who actually match your learning style.
            </p>
          </div>

          <div className="steps-grid">

            <article className="step-card">
              <div className="step-number">01</div>
              <div className="step-icon lavender">♙</div>

              <h3>Create your profile</h3>

              <p>
                Tell us about yourself, your courses,
                interests and preferred study times.
              </p>

              <span className="step-arrow">↗</span>
            </article>

            <article className="step-card featured-step">
              <div className="step-number">02</div>
              <div className="step-icon purple">⌕</div>

              <h3>Discover your matches</h3>

              <p>
                Explore compatible students based on
                subjects, availability and preferences.
              </p>

              <span className="step-arrow">↗</span>
            </article>

            <article className="step-card">
              <div className="step-number">03</div>
              <div className="step-icon peach">♡</div>

              <h3>Connect and collaborate</h3>

              <p>
                Like the students you connect with.
                When they like you back, it's a match!
              </p>

              <span className="step-arrow">↗</span>
            </article>

          </div>
        </section>

        {/* Features */}
        <section className="features-section" id="features">

          <div className="features-content">
            <span className="eyebrow">WHY STUDYBUDDY?</span>

            <h2>
              Studying alone is an option.
              <span> Studying together is better.</span>
            </h2>

            <p>
              The right study partner can make learning more
              engaging, productive and enjoyable.
            </p>

            <div className="feature-list">

              <div>
                <span>✓</span>
                <div>
                  <strong>Subject-based matching</strong>
                  <p>Meet students studying the same courses.</p>
                </div>
              </div>

              <div>
                <span>✓</span>
                <div>
                  <strong>Schedule compatibility</strong>
                  <p>Find people available when you are.</p>
                </div>
              </div>

              <div>
                <span>✓</span>
                <div>
                  <strong>Mutual connections</strong>
                  <p>Connect when both students are interested.</p>
                </div>
              </div>

            </div>
          </div>

          <div className="features-visual">

            <div className="feature-note">
              <span className="note-icon">✦</span>

              <div>
                <strong>Learn together</strong>
                <p>Make every study session count.</p>
              </div>
            </div>

            <div className="feature-illustration">

              <div className="illustration-circle">
                <span>📚</span>
              </div>

              <div className="illustration-person person-one">
                👨🏻‍🎓
              </div>

              <div className="illustration-person person-two">
                👩🏻‍🎓
              </div>

              <div className="illustration-sparkle">✦</div>
              <div className="illustration-sparkle sparkle-two">✧</div>

            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="cta-section">

          <div className="cta-content">
            <span className="eyebrow">
              YOUR LEARNING JOURNEY STARTS HERE
            </span>

            <h2>
              Don't just study harder.
              <br />
              <span>Find your study people.</span>
            </h2>

            <p>
              Meet students who share your goals.
              Build connections that make learning better.
            </p>

            <Link to="/signup" className="cta-button">
              Get started with StudyBuddy <span>↗</span>
            </Link>
          </div>

          <div className="cta-decoration">S</div>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer" id="about">

        <Link to="/" className="brand">
          <span className="brand-icon">S</span>
          <span>study<span className="brand-highlight">buddy</span></span>
        </Link>

        <p>Find your people. Learn better. Grow together.</p>

        <span className="copyright">
          © 2026 StudyBuddy. Made for students.
        </span>

      </footer>

    </div>
  )
}

export default Home
