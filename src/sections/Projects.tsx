import { GITHUB_PROFILE, PROJECTS } from '../data/projects';
import type { Project } from '../data/projects';
import Diagram from '../components/marks/Diagram';
import LinkTo from '../components/LinkTo';
import InlineText from '../components/InlineText';
import './Projects.css';

// The figure is at most 560px wide (Projects.css). On phones it's the full
// width less the gutters (tokens.css): 20px each side, 16px at 374px and below.
const FIGURE_SIZES =
  '(max-width: 374px) calc(100vw - 32px), (max-width: 600px) calc(100vw - 40px), 560px';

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

      <ul className="project-decisions" role="list">
        {project.decisions.map((text) => (
          <li key={text}>
            <InlineText text={text} />
          </li>
        ))}
      </ul>

      {figure && (
        <figure className="project-figure">
          <img
            src={figure.sources[0].src}
            srcSet={figure.sources
              .map((source) => `${source.src} ${source.width}w`)
              .join(', ')}
            sizes={FIGURE_SIZES}
            alt={figure.alt}
            width={figure.width}
            height={figure.height}
            loading="lazy"
            decoding="async"
          />
          {/* A visible link, not a link around the image: on a phone the
              image's text is too small to read, and a wrapped image says
              nothing about opening a bigger one. */}
          <figcaption>
            {figure.caption}{' '}
            <a className="link" href={figure.full}>
              Full size<span className="visually-hidden"> image</span>
            </a>
          </figcaption>
        </figure>
      )}

      {next && (
        <div className="project-next">
          <h4>{next.label}</h4>
          <p>{next.text}</p>
        </div>
      )}

      {project.links.length > 0 && (
        <ul className="log-link project-links" role="list">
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

      <p className="section-more">
        <LinkTo link={GITHUB_PROFILE} />
      </p>
    </section>
  );
}

export default Projects;
