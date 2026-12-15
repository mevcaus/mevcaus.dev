import { githubRepoUrl } from '../data/contact';
import { GITHUB_PROFILE, PROJECTS } from '../data/projects';
import type { Project } from '../data/projects';
import type { SiteLink } from '../data/link';
import Diagram from '../components/marks/Diagram';
import LinkTo from '../components/LinkTo';
import InlineText from '../components/InlineText';
import './Projects.css';

// The figure is at most 560px wide (Projects.css). On phones it's the full
// width less the gutters (tokens.css): 20px each side, 16px at 374px and below.
const FIGURE_SIZES =
  '(max-width: 374px) calc(100vw - 32px), (max-width: 600px) calc(100vw - 40px), 560px';

// Up to this width a figure shows its crop (Figure.narrow), if it has one.
// Below it the whole image's text drops under about 9px, and above it the
// crop's text would be larger than the body text.
const NARROW_SCREEN = '(max-width: 519px)';

// The left column names a public repo and links it, so the code is one click
// from the top of the entry. The visible text starts the link's name, so
// voice control users can say what they see. The bottom row links it again
// as "Code on GitHub" (links), for a reader who got to the end.
function Source({ source }: { source: Project['source'] }) {
  if ('note' in source) return <>{source.note}</>;
  return (
    <a className="link meta-link" href={githubRepoUrl(source.repo)}>
      {source.repo}
      <span className="visually-hidden"> on GitHub</span>
    </a>
  );
}

function ProjectEntry({ project }: { project: Project }) {
  const { figure, next, source } = project;
  const links: SiteLink[] =
    'repo' in source
      ? [{ label: 'Code on GitHub', href: githubRepoUrl(source.repo) }, ...project.links]
      : project.links;

  return (
    <article className="log-row" id={project.id}>
      <h3 className="log-title">{project.name}</h3>
      <p className="log-meta">
        <Source source={source} />
      </p>
      <p className="log-text project-summary">
        <InlineText text={project.summary} />
      </p>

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
          <picture>
            {figure.narrow && (
              <source
                media={NARROW_SCREEN}
                srcSet={figure.narrow.src}
                width={figure.narrow.width}
                height={figure.narrow.height}
              />
            )}
            <img
              src={figure.sources[0].src}
              srcSet={figure.sources
                .map((img) => `${img.src} ${img.width}w`)
                .join(', ')}
              sizes={FIGURE_SIZES}
              alt={figure.alt}
              width={figure.width}
              height={figure.height}
              loading="lazy"
              decoding="async"
            />
          </picture>
          {/* A visible link, not a link around the image: a phone shows
              only part of the image, and a wrapped image says nothing
              about opening a bigger one. */}
          <figcaption>
            {figure.caption}{' '}
            <a className="link" href={figure.full}>
              Full size<span className="visually-hidden"> image</span>
            </a>
          </figcaption>
        </figure>
      )}

      {next && (
        <div className="log-note">
          <h4>{next.label}</h4>
          <p>
            <InlineText text={next.text} />
          </p>
        </div>
      )}

      {links.length > 0 && (
        <ul className="log-link project-links" role="list">
          {links.map((link) => (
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
