
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Profile.css'

const subjects = [
  'Data Structures',
  'Algorithms',
  'Database Management',
  'Operating Systems',
  'Computer Networks',
  'Computer Organization',
  'Mathematics',
  'Programming',
  'Other',
]

const days = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

function Profile() {
  const [selectedSubjects, setSelectedSubjects] = useState([])
  const [selectedDays, setSelectedDays] = useState([])
  const [studyMode, setStudyMode] = useState('In-person')
  const [studyStyle, setStudyStyle] = useState('Discussion-based')
  const [savedProfile, setSavedProfile] = useState(null)
  const [error, setError] = useState('')

  const handleCheckbox = (value, list, setList) => {
    setList((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    )
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (selectedSubjects.length === 0) {
      setError('Please select at least one subject.')
      return
    }

    if (selectedDays.length === 0) {
      setError('Please select at least one available day.')
      return
    }

    const formData = new FormData(event.currentTarget)

    const profile = {
      fullName: formData.get('fullName'),
      college: formData.get('college'),
      branch: formData.get('branch'),
      year: formData.get('year'),
      subjects: selectedSubjects,
      studyMode,
      studyStyle,
      days: selectedDays,
      time: formData.get('time'),
    }

    setSavedProfile(profile)
    setError('')
  }

  return (
    <div className="profile-page">

      {/* Header */}
      <header className="profile-header">
        <Link to="/" className="auth-brand">
          <span className="brand-icon">S</span>
          study<span>buddy</span>
        </Link>

        <Link to="/" className="profile-back">
          ← Back to homepage
        </Link>
      </header>

      <main className="profile-container">

        {/* Heading */}
        <div className="profile-heading">
          <span className="eyebrow">LET'S GET TO KNOW YOU</span>
          <h1>Build your student profile.</h1>
          <p>
            Tell us about yourself so we can find students
            who match your subjects and study preferences.
          </p>
        </div>

        <form className="profile-form" onSubmit={handleSubmit}>

          {/* Personal Information */}
          <section className="profile-section">

            <div className="profile-section-title">
              <span className="profile-section-number">01</span>
              <div>
                <h2>Personal information</h2>
                <p>Basic details about you and your college.</p>
              </div>
            </div>

            <div className="profile-fields">

              <div className="profile-field">
                <label htmlFor="fullName">Full name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  placeholder="Enter your full name"
                  minLength={2}
                  required
                />
              </div>

              <div className="profile-field">
                <label htmlFor="college">College name</label>
                <input
                  type="text"
                  id="college"
                  name="college"
                  placeholder="Enter your college"
                  required
                />
              </div>

              <div className="profile-field">
                <label htmlFor="branch">Branch / Department</label>
                <select id="branch" name="branch" required defaultValue="">
                  <option value="" disabled>Select your branch</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Information Technology">Information Technology</option>
                  <option value="AI and Data Science">AI and Data Science</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Mechanical">Mechanical</option>
                  <option value="Civil">Civil</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="profile-field">
                <label htmlFor="year">Academic year</label>
                <select id="year" name="year" required defaultValue="">
                  <option value="" disabled>Select academic year</option>
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="4th Year">4th Year</option>
                </select>
              </div>

            </div>
          </section>

          {/* Subjects */}
          <section className="profile-section">

            <div className="profile-section-title">
              <span className="profile-section-number">02</span>
              <div>
                <h2>Your subjects</h2>
                <p>Select the subjects you currently want to study with others.</p>
              </div>
            </div>

            <div className="choice-grid">
              {subjects.map((subject) => (
                <label className="choice-item" key={subject}>
                  <input
                    type="checkbox"
                    checked={selectedSubjects.includes(subject)}
                    onChange={() =>
                      handleCheckbox(subject, selectedSubjects, setSelectedSubjects)
                    }
                  />
                  <span>{subject}</span>
                </label>
              ))}
            </div>

          </section>

          {/* Study Preferences */}
          <section className="profile-section">

            <div className="profile-section-title">
              <span className="profile-section-number">03</span>
              <div>
                <h2>Study preferences</h2>
                <p>Choose how you prefer to study with a partner.</p>
              </div>
            </div>

            <label className="profile-group-label">Preferred study mode</label>

            <div className="preference-grid">

              {['In-person', 'Online', 'Hybrid'].map((mode) => (
                <label
                  key={mode}
                  className={`preference-card ${studyMode === mode ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="studyMode"
                    checked={studyMode === mode}
                    onChange={() => setStudyMode(mode)}
                  />
                  <span className="preference-icon">
                    {mode === 'In-person' ? '👥' : mode === 'Online' ? '💻' : '🔄'}
                  </span>
                  <strong>{mode}</strong>
                </label>
              ))}

            </div>

            <label className="profile-group-label">Preferred study style</label>

            <div className="profile-field">
              <select
                value={studyStyle}
                onChange={(event) => setStudyStyle(event.target.value)}
              >
                <option>Discussion-based</option>
                <option>Quiet focused sessions</option>
                <option>Problem-solving together</option>
                <option>Group study</option>
              </select>
            </div>

          </section>

          {/* Availability */}
          <section className="profile-section">

            <div className="profile-section-title">
              <span className="profile-section-number">04</span>
              <div>
                <h2>Your availability</h2>
                <p>Select the days and time when you are usually free.</p>
              </div>
            </div>

            <label className="profile-group-label">Available days</label>

            <div className="days-grid">
              {days.map((day) => (
                <label
                  key={day}
                  className={`day-item ${selectedDays.includes(day) ? 'selected' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={selectedDays.includes(day)}
                    onChange={() =>
                      handleCheckbox(day, selectedDays, setSelectedDays)
                    }
                  />
                  {day.slice(0, 3)}
                </label>
              ))}
            </div>

            <div className="profile-field time-field">
              <label htmlFor="time">Preferred study time</label>
              <select id="time" name="time" required defaultValue="">
                <option value="" disabled>Select your preferred time</option>
                <option value="Morning">Morning (6 AM – 12 PM)</option>
                <option value="Afternoon">Afternoon (12 PM – 5 PM)</option>
                <option value="Evening">Evening (5 PM – 9 PM)</option>
                <option value="Flexible">Flexible</option>
              </select>
            </div>

          </section>

          {/* Error */}
          {error && (
            <p className="profile-error" role="alert">
              {error}
            </p>
          )}

          {/* Submit */}
          <button type="submit" className="profile-submit">
            Save profile <span>→</span>
          </button>

          <p className="profile-disclaimer">
            Your profile details will be connected to your account
            when backend integration is implemented.
          </p>

        </form>

        {/* Temporary frontend preview */}
        {savedProfile && (
          <section className="saved-profile">
            <span className="eyebrow">PROFILE PREVIEW</span>
            <h2>Profile details captured successfully!</h2>

            <p><strong>Name:</strong> {savedProfile.fullName}</p>
            <p><strong>College:</strong> {savedProfile.college}</p>
            <p><strong>Branch:</strong> {savedProfile.branch}</p>
            <p><strong>Year:</strong> {savedProfile.year}</p>
            <p><strong>Subjects:</strong> {savedProfile.subjects.join(', ')}</p>
            <p><strong>Study mode:</strong> {savedProfile.studyMode}</p>
            <p><strong>Study style:</strong> {savedProfile.studyStyle}</p>
            <p><strong>Available days:</strong> {savedProfile.days.join(', ')}</p>
            <p><strong>Preferred time:</strong> {savedProfile.time}</p>
          </section>
        )}

      </main>
    </div>
  )
}

export default Profile
