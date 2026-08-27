const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Python',
  'Java',
  'C++',
  'Linux',
  'Git',
  'Cybersecurity',
]

export default function About() {
  return (
    <div className="page page-about">
      <header className="page-head">
        <p className="page-eyebrow">Get to know me</p>
        <h1 className="page-title">About Me</h1>
      </header>

      <section className="about-section glass-card">
        <h2 className="section-title">About Me</h2>
        <p className="section-text">
          I&apos;m Manthan, a Bachelor of Computer Applications (BCA) student
          with a strong passion for software development and cybersecurity. I
          enjoy turning ideas into practical, well-built applications and
          spend a lot of time exploring how systems work under the hood. From
          crafting clean front-end interfaces to experimenting with Linux and
          network security, I&apos;m always learning and building.
        </p>
      </section>

      <section className="about-section glass-card">
        <h2 className="section-title">Education</h2>
        <div className="edu-item">
          <h3 className="edu-degree">Bachelor of Computer Applications (BCA)</h3>
          <p className="section-text">
            Currently pursuing my BCA, where I&apos;m building a solid
            foundation in programming, data structures, databases, and computer
            networks. Alongside coursework, I actively work on personal projects
            to sharpen my development and security skills.
          </p>
        </div>
      </section>

      <section className="about-section">
        <h2 className="section-title">Skills</h2>
        <ul className="skills-grid">
          {skills.map((skill) => (
            <li key={skill} className="skill-badge glass-card">
              {skill}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
