import type { CSSProperties } from 'react';
import { githubRepoUrl } from '../data/contact';
import { GITHUB_PROFILE, PROJECTS, projectById } from '../data/projects';
import type { Project } from '../data/projects';
import TextLink from '../components/TextLink';
import RepoLink from '../components/RepoLink';
import InlineText from '../components/InlineText';
import LabeledNote, { LabeledBlock } from '../components/LabeledNote';
import { closingLinks } from '../utils/closingLinks';
import { stackList } from '../utils/keep';
import './Projects.css';

// The figure's width at each breakpoint (16px text), for `sizes`: the page
// less its gutters, and beside the log's label column less that too. The
// last entry is Projects.css's 668px cap. Update it if a gutter or the
// label column changes.
const FIGURE_SIZES = [
  '(max-width: 23.375em) calc(100vw - 32px)',
  '(max-width: 40em) calc(100vw - 40px)',
  '(max-width: 45em) calc(100vw - 64px)',
  '(max-width: 53.75em) calc(100vw - 256px)',
  '(max-width: 61.1875em) calc(100vw - 312px)',
  '668px',
].join(', ');

// The phone version shows wherever that width is under 534px, where the
// wide image's smallest text would drop under about 9.5px: up to 573px,
// and beside the label column up to 789px. Those are px like the gutters,
// so recompute them if FIGURE_SIZES changes. Projects.css uses the same
// query (figureQuery.test.ts).
const NARROW_SCREEN = '(max-width: 573px), (width > 45em) and (max-width: 789px)';

// Where the code lives: a public repo, linked, or a short note, and for a
// private project, the entry with public code in its language. It sits
// under the project's proof, in the left column on wide screens and under
// the name on phones.
// Each line is its own paragraph, so the smoke test can check that each
// fits on one line.
function Source({ source }: { source: Project['source'] }) {
  if ('repo' in source) {
    return (
      <p className="project-source">
        <RepoLink repo={source.repo} />
      </p>
    );
  }
  const { note, publicCode } = source;
  return (
    <>
      <p className="project-source">{note}</p>
      {publicCode && (
        <p>
          See{' '}
          <a className="link meta-link" href={`#${publicCode.project}`}>
            {projectById(publicCode.project).name}
          </a>{' '}
          for {publicCode.language} code
        </p>
      )}
    </>
  );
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
        <Source source={source} />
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
            {/* As prose, so "made-up" doesn't break at its hyphen. */}
            <InlineText text={figure.caption} />{' '}
            <a className="link meta-link figure-full" href={figure.full}>
              Full size<span className="visually-hidden">{` image of ${figure.subject}`}</span>
            </a>
          </figcaption>
        </figure>
      )}

      <LabeledNote note={keyDecision} />

      {/* Its own heading, so the bullets don't read as more of the key
          decision above them. A list of topics means little alone in a
          headings list, so it carries the project's name for screen
          readers. */}
      {project.decisions && (
        <LabeledBlock label={project.decisions.label} entry={project.name}>
          <ul className="project-decisions" role="list">
            {project.decisions.items.map((text) => (
              <li key={text}>
                <InlineText text={text} />
              </li>
            ))}
          </ul>
        </LabeledBlock>
      )}

      {note && <LabeledNote note={note} entry={project.name} />}

      {links.length > 0 && (
        <ul className="log-link project-links" role="list">
          {links.map((link) => (
            <li key={link.href}>
              <TextLink href={link.href}>
                {/* One span, so the label wraps as one line of text inside
                    the link's flex box (controls.css). */}
                <span>
                  <InlineText text={link.label} />
                </span>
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
