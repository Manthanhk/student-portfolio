import ProjectCard from '../components/ProjectCard.jsx'

const projects = [
  {
    id: 1,
    title: 'Pokémon Search App',
    description:
      'A responsive web application for searching and displaying Pokémon information.',
    techStack: ['React', 'JavaScript', 'CSS'],
    image: '/projects/pokemon-search.png',
    link: 'https://github.com/',
  },
  {
    id: 2,
    title: 'Cybersecurity Network Scanner',
    description:
      'A cybersecurity-focused project for learning about network scanning and security analysis.',
    techStack: ['Python', 'Linux', 'Networking'],
    image: '/projects/network-scanner.png',
    link: 'https://github.com/',
  },
  {
    id: 3,
    title: 'Personal Portfolio',
    description:
      'A responsive personal portfolio website showcasing projects, skills, and contact information.',
    techStack: ['React', 'Vite', 'CSS'],
    image: '/projects/portfolio.png',
    link: 'https://github.com/',
  },
  {
    id: 4,
    title: 'Task Management App',
    description:
      'A simple task management application for creating, tracking, and organizing tasks.',
    techStack: ['JavaScript', 'React', 'CSS'],
    image: '/projects/task-manager.png',
    link: 'https://github.com/',
  },
]

export default function Projects() {
  return (
    <div className="page page-projects">
      <header className="page-head">
        <p className="page-eyebrow">Things I&apos;ve built</p>
        <h1 className="page-title">Projects</h1>
        <p className="page-sub">
          A selection of development and cybersecurity projects I&apos;ve worked
          on.
        </p>
      </header>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
            techStack={project.techStack}
            image={project.image}
            link={project.link}
          />
        ))}
      </div>
    </div>
  )
}
