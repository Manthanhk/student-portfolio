import ContactForm from '../components/ContactForm.jsx'

export default function Contact() {
  return (
    <div className="page page-contact">
      <header className="page-head">
        <p className="page-eyebrow">Let&apos;s connect</p>
        <h1 className="page-title">Contact</h1>
        <p className="page-sub">
          Have a question or want to work together? Send me a message.
        </p>
      </header>

      <div className="contact-layout">
        <aside className="contact-info glass-card">
          <h2 className="section-title">Reach out</h2>
          <p className="section-text">
            I&apos;m always open to discussing new projects, learning
            opportunities, or collaboration in development and cybersecurity.
          </p>
          <ul className="contact-details">
            <li>
              <span className="detail-label">Email</span>
              <a href="mailto:manthan@example.com">manthan@example.com</a>
            </li>
            <li>
              <span className="detail-label">GitHub</span>
              <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
                github.com/manthan
              </a>
            </li>
            <li>
              <span className="detail-label">LinkedIn</span>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/manthan
              </a>
            </li>
          </ul>
        </aside>

        <ContactForm />
      </div>
    </div>
  )
}
