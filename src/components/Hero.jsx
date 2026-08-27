import { useNavigate } from 'react-router-dom'

export default function Hero() {
  const navigate = useNavigate()

  return (
    <section className="hero">
      <div className="hero-text">
        <p className="hero-eyebrow">Hi, I&apos;m</p>
        <h1 className="hero-name">Manthan</h1>
        <p className="hero-role">
          BCA Student <span className="sep">|</span> Developer{' '}
          <span className="sep">|</span> Cybersecurity Enthusiast
        </p>
        <p className="hero-intro">
          I&apos;m a BCA student passionate about software development,
          cybersecurity, Linux, and building practical technology projects.
        </p>

        <div className="hero-actions">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigate('/projects')}
          >
            View My Projects
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => navigate('/contact')}
          >
            Contact Me
          </button>
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <div className="glass-card profile-card">
          <div className="profile-avatar">M</div>
          <div className="profile-body">
            <p className="profile-name">Manthan</p>
            <p className="profile-tag">@manthan.dev</p>
          </div>
          <ul className="profile-stats">
            <li>
              <span className="stat-num">10+</span>
              <span className="stat-label">Skills</span>
            </li>
            <li>
              <span className="stat-num">4+</span>
              <span className="stat-label">Projects</span>
            </li>
            <li>
              <span className="stat-num">Linux</span>
              <span className="stat-label">Daily Driver</span>
            </li>
          </ul>
          <div className="terminal">
            <div className="terminal-bar">
              <span />
              <span />
              <span />
            </div>
            <pre className="terminal-body">
{`$ whoami
manthan
$ cat focus.txt
> dev + security
$ status --now
> building things`}
            </pre>
          </div>
        </div>
        <div className="hero-glow" />
      </div>
    </section>
  )
}
