
import { Link } from 'react-router-dom'
import './Matches.css'

// Read information saved by Discover
function readStoredArray(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || '[]')

    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

function Matches() {
  const matches = readStoredArray('studybuddy-matches')
  const likedStudents = readStoredArray('studybuddy-liked')

  return (
    <div className="matches-page">

      {/* Navigation */}
      <header className="matches-navbar">

        <Link to="/" className="matches-brand">
          <span className="matches-brand-icon">S</span>
          <span>study<span>buddy</span></span>
        </Link>

        <nav className="matches-nav">
          <Link to="/">Home</Link>
          <Link to="/profile">My Profile</Link>
          <Link to="/discover">Discover</Link>
          <span className="matches-active">Matches</span>
        </nav>

        <Link to="/discover" className="matches-discover-link">
          Discover students ↗
        </Link>

      </header>

      <main className="matches-container">

        {/* Heading */}
        <section className="matches-heading">

          <div>
            <span className="matches-eyebrow">
              YOUR CONNECTIONS
            </span>

            <h1>
              Your study <span>matches.</span>
            </h1>

            <p>
              Great connections start with shared interests.
              Here are the students who mutually liked you.
            </p>
          </div>

          <div className="matches-total">
            <span>TOTAL MATCHES</span>
            <strong>{matches.length}</strong>
          </div>

        </section>

        {/* Statistics */}
        <section className="matches-stats">

          <div className="matches-stat-card">
            <span className="matches-stat-icon">♥</span>

            <div>
              <strong>{matches.length}</strong>
              <p>Mutual matches</p>
            </div>
          </div>

          <div className="matches-stat-card">
            <span className="matches-stat-icon">♡</span>

            <div>
              <strong>{likedStudents.length}</strong>
              <p>Students liked</p>
            </div>
          </div>

        </section>

        {/* Connection Cards */}
        <section className="matches-content">

          <div className="matches-section-heading">

            <div>
              <h2>Your connections</h2>
              <p>
                Students interested in studying together.
              </p>
            </div>

            <Link to="/discover">
              Find more partners →
            </Link>

          </div>

          {matches.length > 0 ? (

            <div className="matches-grid">

              {matches.map((student) => (

                <article
                  className="connection-card"
                  key={student.id}
                >

                  <div className="connection-card-top">

                    <span className="connection-badge">
                      <span>✓</span> MUTUAL MATCH
                    </span>

                    <span className="connection-heart">♥</span>

                  </div>

                  <div className="connection-avatar">
                    {student.avatar}
                  </div>

                  <h3>{student.name}</h3>

                  <p className="connection-branch">
                    {student.branch} · {student.year}
                  </p>

                  {/* Compatibility */}
                  <div className="connection-compatibility">

                    <div>
                      <span>Compatibility</span>
                      <strong>
                        {student.compatibility}%
                      </strong>
                    </div>

                    <div className="connection-progress">
                      <div
                        style={{
                          width: `${student.compatibility}%`,
                        }}
                      ></div>
                    </div>

                  </div>

                  {/* Subjects */}
                  <div className="connection-details">

                    <h4>Subjects</h4>

                    <div className="connection-tags">

                      {student.subjects.map((subject) => (
                        <span key={subject}>
                          {subject}
                        </span>
                      ))}

                    </div>

                  </div>

                  {/* Availability */}
                  <div className="connection-availability">

                    <span>◷</span>

                    <div>
                      <strong>Study availability</strong>
                      <p>{student.available}</p>
                    </div>

                  </div>

                  <div className="connection-footer">
                    <span>Matched on StudyBuddy</span>
                    <span>♥</span>
                  </div>

                </article>

              ))}

            </div>

          ) : (

            /* Empty State */
            <div className="matches-empty">

              <div className="empty-match-icon">♡</div>

              <span className="matches-eyebrow">
                YOUR NEXT CONNECTION IS WAITING
              </span>

              <h2>No matches yet.</h2>

              <p>
                Explore student profiles and like the people
                you'd enjoy studying with. When they like you
                back, you'll find your match here.
              </p>

              <Link
                to="/discover"
                className="empty-match-button"
              >
                Discover study partners →
              </Link>

            </div>

          )}

        </section>

      </main>

    </div>
  )
}

export default Matches
