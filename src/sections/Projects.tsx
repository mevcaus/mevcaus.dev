import type { CSSProperties } from 'react';
import { githubRepoUrl } from '../data/contact';
import { GITHUB_PROFILE, PROJECTS } from '../data/projects';
import type { Project } from '../data/projects';
import TextLink from '../components/TextLink';
import RepoLink from '../components/RepoLink';
import InlineText from '../components/InlineText';
import LabeledNote from '../components/LabeledNote';
import { closingLinks } from '../utils/closingLinks';
import { stackList } from '../utils/keep';
import './Projects.css';

// The figure's rendered width at the default 16px text: the page less the
// gutters (tokens.css), and from 721px (45.0625em) less the log's label
// column and gap too (log.css). Projects.css caps it at 668px. The queries
// are in em like the stylesheets'. Update it if a gutter or the label
// column changes.
const FIGURE_SIZES = [
  '(max-width: 23.375em) calc(100vw - 32px)',
  '(max-width: 40em) calc(100vw - 40px)',
  '(max-width: 45em) calc(100vw - 64px)',
  '(max-width: 53.75em) calc(100vw - 256px)',
  '(max-width: 61.1875em) calc(100vw - 312px)',
  '668px',
].join(', ');

// Where the phone version (Figure.narrow) shows: wherever the column
// (FIGURE_SIZES) is under 534px, below which the wide image's smallest text
// drops under about 9.5px: up to 573px, and from the log's two columns
// (over 45em, log.css) to 789px. The column widths are pixel facts, so
// they stay in px. Recompute them if FIGURE_SIZES changes. Projects.css
// uses the same query (figureQuery.test.ts).
const NARROW_SCREEN = '(max-width: 573px), (width > 45em) and (max-width: 789px)';

// Where the code lives: a public repo, linked, or a short note. It sits
// under the project's proof, in the left column on wide screens and under
// the name on phones.
function Source({ source }: { source: Project['source'] }) {
  if ('note' in source) return <>{source.note}</>;
  return <RepoLink repo={source.repo} />;
}

function ProjectEntry({ project }: { project: Project }) {
  const { figure, keyDecision, note, source } = project;
  const links = closingLinks(
    project.links,
    'repo' in source ? githubRepoUrl(source.repo) : null,
    project.name,
  );

  return (
    <article className="log-row" id={project.id}>
      <h3 className="log-title">{project.name}</h3>
      <div className="log-meta">
        <p className="project-proof">{project.proof}</p>
        <p className="project-source">
          <Source source={source} />
        </p>
      </div>
      <p className="log-text">
        <InlineText text={project.summary} />
      </p>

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
          {/* A visible link: a linked image doesn't say it opens a bigger one. */}
          <figcaption>
            {figure.caption}{' '}
            <a className="link meta-link figure-full" href={figure.full}>
              Full size<span className="visually-hidden">{` image of ${figure.subject}`}</span>
            </a>
          </figcaption>
        </figure>
      )}

      <LabeledNote note={keyDecision} />

      {/* A heading only screen readers see, so the bullets don't read as
          part of the key decision's section when moving by heading. It
          names the project, since every entry has one. */}
      {project.decisions.length > 0 && (
        <>
          <h4 className="visually-hidden">Other details, {project.name}</h4>
          <ul className="project-decisions" role="list">
            {project.decisions.map((text) => (
              <li key={text}>
                <InlineText text={text} />
              </li>
            ))}
          </ul>
        </>
      )}

      {note && <LabeledNote note={note} entry={project.name} />}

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
    <section className="section" id="projects" aria-labelledby="projects-title">
      <h2 className="section-title" id="projects-title">Projects</h2>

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
