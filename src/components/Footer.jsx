const socials = [
  { label: 'GitHub', href: 'https://github.com/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Email', href: 'mailto:manthan@example.com' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <p className="footer-name">Manthan</p>
          <p className="footer-tag">
            BCA Student | Developer | Cybersecurity Enthusiast
          </p>
        </div>

        <nav className="footer-links" aria-label="Social links">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {social.label}
            </a>
          ))}
        </nav>
      </div>

      <p className="footer-copy">
        &copy; {year} Manthan. All rights reserved.
      </p>
    </footer>
  )
}
