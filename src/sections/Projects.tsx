import type { CSSProperties } from 'react';
import { githubRepoUrl } from '../data/contact';
import { GITHUB_PROFILE, PROJECTS } from '../data/projects';
import type { Project } from '../data/projects';
import TextLink from '../components/TextLink';
import RepoLink from '../components/RepoLink';
import InlineText from '../components/InlineText';
import { closingLinks } from '../utils/closingLinks';
import { stackList } from '../utils/stackList';
import './Projects.css';

// The figure's width (Projects.css caps it at 668px, the alert's drawn
// width). Up to 720px it's the page less the gutters (tokens.css: 16px a
// side to 374px, 20px to 640px, then 32px). From 721px it's the log's
// content column: the page less the gutters, the label column, and the gap
// (160px and 32px to 860px, then 200px and 48px).
const FIGURE_SIZES = [
  '(max-width: 374px) calc(100vw - 32px)',
  '(max-width: 640px) calc(100vw - 40px)',
  '(max-width: 720px) calc(100vw - 64px)',
  '(max-width: 860px) calc(100vw - 256px)',
  '(max-width: 979px) calc(100vw - 312px)',
  '668px',
].join(', ');

// Where a figure shows its phone version (Figure.narrow), if it has one:
// wherever the column is under 534px (FIGURE_SIZES), so the 668px wide image
// would show under 80% of its size and its smallest text under about 9.5px.
// That's up to 573px in one column and 721 to 789px on tablets (the iPad
// mini at 744 and 768px iPads). Projects.css caps the figure at the phone
// version's 1x width (--narrow-max) there, so its text never grows past the
// body text.
const NARROW_SCREEN = '(max-width: 573px), (min-width: 721px) and (max-width: 789px)';

// Where the code lives: a public repo, linked, or a short note. It sits in
// the left column on wide screens and under the name on phones.
function Source({ source }: { source: Project['source'] }) {
  if ('note' in source) return <>{source.note}</>;
  return <RepoLink repo={source.repo} />;
}

function ProjectEntry({ project }: { project: Project }) {
  const { figure, note, source } = project;
  const links = closingLinks(
    project.links,
    'repo' in source ? githubRepoUrl(source.repo) : null,
    project.name,
  );

  return (
    <article className="log-row" id={project.id}>
      <h3 className="log-title">{project.name}</h3>
      <div className="log-meta">
        <p>
          <Source source={source} />
        </p>
        <p className="project-proof">{project.proof}</p>
      </div>
      <p className="log-text">
        <InlineText text={project.summary} />
      </p>

      {/* A figure shows what the project does, so it comes before the
          decisions, right under the summary it illustrates. */}
      {figure && (
        <figure
          className="project-figure"
          // Projects.css keeps a phone version at its 1x width, and fills
          // the image's box with its backdrop until it loads.
          style={
            {
              '--figure-bg': figure.backdrop.background,
              '--figure-text': figure.backdrop.text,
              ...(figure.narrow && { '--narrow-max': `${figure.narrow.width / 2}px` }),
            } as CSSProperties
          }
        >
          <picture>
            {figure.narrow && (
              <source
                media={NARROW_SCREEN}
                srcSet={`${figure.narrow.src} 2x`}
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
          {/* A visible link, not a link around the image: a wrapped
              image says nothing about opening a bigger one. */}
          <figcaption>
            {figure.caption}{' '}
            <a className="link meta-link" href={figure.full}>
              Full size<span className="visually-hidden">{` image of ${figure.subject}`}</span>
            </a>
          </figcaption>
        </figure>
      )}

      <ul className="project-decisions" role="list">
        {project.decisions.map((text) => (
          <li key={text}>
            <InlineText text={text} />
          </li>
        ))}
      </ul>

      {note && (
        <div className="log-note">
          <h4>{note.label}</h4>
          <p>
            <InlineText text={note.text} />
          </p>
        </div>
      )}

      {links.length > 0 && (
        <ul className="log-link project-links" role="list">
          {links.map((link) => (
            <li key={link.href}>
              <TextLink href={link.href}>
                {link.label}
                {link.hiddenContext && (
                  <span className="visually-hidden">{link.hiddenContext}</span>
                )}
              </TextLink>
            </li>
          ))}
        </ul>
      )}

      <p className="log-stack">{stackList(project.stack)}</p>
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
        <TextLink href={GITHUB_PROFILE.href}>{GITHUB_PROFILE.label}</TextLink>
      </p>
    </section>
  );
}

export default Projects;
