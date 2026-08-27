import { useState } from 'react'

export default function ProjectCard({ title, description, techStack, image, link }) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <article className="glass-card project-card">
      <div className="project-media">
        {image && !imgFailed ? (
          <img
            src={image}
            alt={`${title} preview`}
            loading="lazy"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="project-media-fallback" aria-hidden="true">
            <span>{title.charAt(0)}</span>
          </div>
        )}
      </div>

      <div className="project-body">
        <h3 className="project-title">{title}</h3>
        <p className="project-desc">{description}</p>

        <ul className="tech-list">
          {techStack.map((tech) => (
            <li key={tech} className="tech-badge">
              {tech}
            </li>
          ))}
        </ul>

        <a
          className="btn btn-primary project-link"
          href={link}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Project
        </a>
      </div>
    </article>
  )
}
