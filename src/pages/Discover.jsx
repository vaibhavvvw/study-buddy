
import { useState } from 'react'
import { Link } from 'react-router-dom'
import useMatches from '../hooks/useMatches'
import './Discover.css'

// Read saved information safely
function readStoredArray(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

function Discover() {
  const { matches: firestoreStudents, loading, error, refetch } = useMatches()
  const students = firestoreStudents.map((student) => ({
    ...student,
    avatar: student.avatar || '🎓',
    college: student.college || 'College not provided',
    compatibility: Number.isFinite(student.compatibility) ? student.compatibility : null,
    subjects: Array.isArray(student.subjects)
      ? student.subjects
      : [student.course_code].filter(Boolean),
    available: student.available || (
      Array.isArray(student.available_times)
        ? student.available_times.join(', ')
        : 'Not specified'
    ),
    studyMode: student.studyMode || student.preferred_mode || 'Not specified',
    studyStyle: student.studyStyle || student.study_style || 'Not specified',
    bio: student.bio || 'No bio provided.',
  }))

  // Current student card number
  const [currentIndex, setCurrentIndex] = useState(0)

  // Previously liked students
  const [likedStudents, setLikedStudents] = useState(
    () => readStoredArray('studybuddy-liked')
  )

  // Previously matched students
  const [matches, setMatches] = useState(
    () => readStoredArray('studybuddy-matches')
  )

  // Student shown in the match popup
  const [matchStudent, setMatchStudent] = useState(null)

  // Get the current student from the array
  const currentStudent = students[currentIndex]

  // Skip the current student
  const handleSkip = () => {
    setCurrentIndex((previous) => previous + 1)
  }

  // Like the current student
  const handleLike = () => {
    if (!currentStudent) return

    // Save liked student ID without duplicates
    const updatedLiked = [
      ...new Set([...likedStudents, currentStudent.id]),
    ]

    setLikedStudents(updatedLiked)

    localStorage.setItem(
      'studybuddy-liked',
      JSON.stringify(updatedLiked)
    )

    // Simulate a mutual match for demo profiles
    if (currentStudent.mutualLike) {
      const alreadyMatched = matches.some(
        (student) => student.id === currentStudent.id
      )

      const updatedMatches = alreadyMatched
        ? matches
        : [...matches, currentStudent]

      setMatches(updatedMatches)

      localStorage.setItem(
        'studybuddy-matches',
        JSON.stringify(updatedMatches)
      )

      setMatchStudent(currentStudent)
    } else {
      // No mutual match: move to the next student
      setCurrentIndex((previous) => previous + 1)
    }
  }

  // Close popup and continue
  const closeMatch = () => {
    setMatchStudent(null)
    setCurrentIndex((previous) => previous + 1)
  }

  // Restart demo cards
  const resetDiscover = () => {
    setCurrentIndex(0)
  }

  return (
    <div className="discover-page">

      {/* Navigation */}
      <header className="discover-navbar">

        <Link to="/" className="discover-brand">
          <span className="discover-brand-icon">S</span>
          <span>study<span>buddy</span></span>
        </Link>

        <nav className="discover-nav">
          <Link to="/">Home</Link>
          <Link to="/profile">My Profile</Link>
          <span className="active-discover">Discover</span>
          <Link to="/matches">Matches</Link>
        </nav>

        <Link to="/profile" className="discover-profile-link">
          My Profile
        </Link>

      </header>

      <main className="discover-container">

        {/* Page heading */}
        <section className="discover-heading">

          <div>
            <span className="discover-eyebrow">
              YOUR NEXT STUDY CONNECTION
            </span>

            <h1>
              Discover your <span>study buddy.</span>
            </h1>

            <p>
              Meet students who share your subjects,
              schedules and learning interests.
            </p>
          </div>

          <div className="discover-counter">
            <span>PROFILES EXPLORED</span>

            <strong>
              {Math.min(currentIndex, students.length)} / {students.length}
            </strong>
          </div>

        </section>

        {/* Main layout */}
        <section className="discover-layout">

          <div className="discover-main">

            {loading ? (
              <div className="no-students">
                <h2>Loading student profiles...</h2>
              </div>
            ) : error ? (
              <div className="no-students">
                <h2>Unable to load student profiles.</h2>
                <p>{error}</p>
                <button onClick={() => refetch()} className="discover-reset">
                  Try again
                </button>
              </div>
            ) : currentStudent ? (

              <article className="student-card">

                <div className="student-card-top">

                  <span className="student-status">
                    <span></span> STUDY PARTNER
                  </span>

                </div>

                {/* Student information */}
                <div className="student-profile">

                  <div className="student-avatar">
                    {currentStudent.avatar}
                  </div>

                  <div className="student-basic-info">

                    <h2>{currentStudent.name || 'Student'}</h2>

                    <p>
                      {currentStudent.branch || 'Branch not provided'} · {currentStudent.year || 'Year not provided'}
                    </p>

                    <span className="student-college">
                      {currentStudent.college}
                    </span>

                  </div>

                </div>

                {/* Compatibility */}
                <div className="student-compatibility">

                  <div className="compatibility-heading">

                    <div>
                      <span>COMPATIBILITY SCORE</span>
                      <p>Based on study preferences and subjects</p>
                    </div>

                    <strong>
                      {currentStudent.compatibility === null
                        ? 'Not calculated'
                        : `${currentStudent.compatibility}%`}
                    </strong>

                  </div>

                  <div className="student-progress">
                    <div
                      style={{
                        width: `${currentStudent.compatibility || 0}%`,
                      }}
                    />
                  </div>

                </div>

                {/* Subjects */}
                <div className="student-detail">

                  <h3>
                    <span>📚</span> Subjects they study
                  </h3>

                  <div className="student-tags">
                    {currentStudent.subjects.map((subject) => (
                      <span key={subject}>{subject}</span>
                    ))}
                  </div>

                </div>

                {/* Availability */}
                <div className="student-detail">

                  <h3>
                    <span>◷</span> Study availability
                  </h3>

                  <p>{currentStudent.available}</p>

                </div>

                {/* Preferences */}
                <div className="student-preferences">

                  <div>
                    <span>STUDY MODE</span>
                    <strong>{currentStudent.studyMode}</strong>
                  </div>

                  <div>
                    <span>STUDY STYLE</span>
                    <strong>{currentStudent.studyStyle}</strong>
                  </div>

                </div>

                {/* About */}
                <div className="student-about">

                  <h3>About</h3>
                  <p>{currentStudent.bio}</p>

                </div>

                {/* Buttons */}
                <div className="discover-actions">

                  <button
                    className="discover-skip"
                    onClick={handleSkip}
                    aria-label="Skip student"
                  >
                    ✕
                  </button>

                  <span>PASS</span>

                  <button
                    className="discover-like"
                    onClick={handleLike}
                    aria-label="Like student"
                  >
                    ♥
                  </button>

                  <span>LIKE</span>

                </div>

              </article>

            ) : (

              <div className="no-students">

                <div>🎓</div>

                <h2>
                  {students.length ? "You've explored everyone!" : 'No student profiles yet.'}
                </h2>

                <p>
                  {students.length
                    ? "You've reached the end of the available student profiles."
                    : 'Student profiles added to Firestore will appear here.'}
                </p>

                {students.length > 0 && (
                  <button
                    onClick={resetDiscover}
                    className="discover-reset"
                  >
                    Explore again
                  </button>
                )}

              </div>

            )}

          </div>

          {/* Sidebar */}
          <aside className="discover-sidebar">

            <div className="sidebar-card">

              <span className="sidebar-eyebrow">
                YOUR ACTIVITY
              </span>

              <h3>Your connections</h3>

              <div className="activity-stat">

                <span>♥</span>

                <div>
                  <strong>{likedStudents.length}</strong>
                  <p>Students liked</p>
                </div>

              </div>

              <div className="activity-stat">

                <span>✦</span>

                <div>
                  <strong>{matches.length}</strong>
                  <p>Mutual matches</p>
                </div>

              </div>

              <Link to="/matches" className="discover-profile-link">
                View my matches →
              </Link>

            </div>

            <div className="sidebar-card preferences-sidebar">

              <span className="sidebar-eyebrow">
                MATCHING TIPS
              </span>

              <h3>Find better connections</h3>

              <div className="tip-item">
                <span>01</span>
                <p>Choose students who study your subjects.</p>
              </div>

              <div className="tip-item">
                <span>02</span>
                <p>Compare your available study timings.</p>
              </div>

              <div className="tip-item">
                <span>03</span>
                <p>Look for compatible learning preferences.</p>
              </div>

            </div>

            <div className="sidebar-note">
              <span>✦</span>
              <p>
                A good study partner makes learning
                more collaborative and enjoyable.
              </p>
            </div>

          </aside>

        </section>

      </main>

      {/* Mutual match popup */}
      {matchStudent && (

        <div className="match-overlay">

          <div className="match-popup">

            <div className="match-sparkle">✦</div>

            <div className="match-heart">♥</div>

            <span className="match-eyebrow">
              IT'S A MUTUAL MATCH!
            </span>

            <h2>You found your study buddy!</h2>

            <div className="match-person">

              <div className="match-person-avatar">
                {matchStudent.avatar}
              </div>

              <strong>{matchStudent.name}</strong>

              <p>
                {matchStudent.branch || 'Branch not provided'} · {matchStudent.year || 'Year not provided'}
              </p>

            </div>

            <p className="match-description">
              You both are interested in studying together.
              Great connections start here!
            </p>

            <button
              className="match-continue"
              onClick={closeMatch}
            >
              Continue discovering →
            </button>

            <Link to="/matches" className="back-home">
              View all matches
            </Link>

          </div>

        </div>

      )}

    </div>
  )
}

export default Discover
