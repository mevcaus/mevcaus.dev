import { Link } from 'react-router-dom';
import { GITHUB_PROFILE, PROJECTS } from '../data/projects';
import type { Project, ProjectLink } from '../data/projects';
import Diagram from '../components/marks/Diagram';
import './Projects.css';

function LinkTo({ link }: { link: ProjectLink }) {
  return link.href.startsWith('/') ? (
    <Link className="text-link" to={link.href}>
      {link.label}
    </Link>
  ) : (
    <a className="text-link" href={link.href}>
      {link.label}
    </a>
  );
}

function ProjectEntry({ project }: { project: Project }) {
  const { figure, next } = project;

  return (
    <article className="log-row" id={project.id}>
      <h3 className="log-title">{project.name}</h3>
      <p className="log-meta">{project.kind}</p>
      <p className="log-text project-summary">{project.summary}</p>

      <div className="project-diagram">
        <Diagram spec={project.diagram} />
      </div>

      <ul className="project-decisions">
        {project.decisions.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>

      {figure && (
        <figure className="project-figure">
          <a href={figure.src} className="project-figure-link">
            <img
              src={figure.src}
              alt={figure.alt}
              width={figure.width}
              height={figure.height}
              loading="lazy"
            />
          </a>
          <figcaption>{figure.caption}</figcaption>
        </figure>
      )}

      {next && (
        <div className="project-next">
          <h4>{next.label}</h4>
          <p>{next.text}</p>
        </div>
      )}

      {project.links.length > 0 && (
        <ul className="log-link project-links">
          {project.links.map((link) => (
            <li key={link.href}>
              <LinkTo link={link} />
            </li>
          ))}
        </ul>
      )}

      <p className="log-stack">{project.stack.join(', ')}</p>
    </article>
  );
}

function Projects() {
  return (
    <section className="section" id="projects">
      <h2 className="section-title">Projects</h2>

      {PROJECTS.map((project) => (
        <ProjectEntry key={project.id} project={project} />
      ))}

      <p className="projects-more">
        <LinkTo link={GITHUB_PROFILE} />
      </p>
    </section>
  );
}

export default Projects;
