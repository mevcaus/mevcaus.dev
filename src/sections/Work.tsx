import { EDUCATION, JOBS, STACK } from '../data/experience';
import type { Job, Month } from '../data/experience';
import type { LabeledParagraph } from '../data/note';
import { formatMonth } from '../utils/date';
import InlineText from '../components/InlineText';
import TextLink from '../components/TextLink';
import { stackList } from '../utils/stackList';
import './Work.css';

function MonthTime({ value }: { value: Month }) {
  return <time dateTime={value}>{formatMonth(value)}</time>;
}

// A fragment, not a wrapper: each paragraph is its own item in the row's
// grid. A labeled one is a story from the job, under a small heading like
// a project's "What I'd change" (log.css).
function LogText({ paragraphs }: { paragraphs: (string | LabeledParagraph)[] }) {
  return (
    <>
      {paragraphs.map((paragraph) =>
        typeof paragraph === 'string' ? (
          <p key={paragraph} className="log-text">
            <InlineText text={paragraph} />
          </p>
        ) : (
          <div key={paragraph.text} className="log-note">
            <h4>{paragraph.label}</h4>
            <p>
              <InlineText text={paragraph.text} />
            </p>
          </div>
        ),
      )}
    </>
  );
}

// Each entry is the grid itself: the heading comes first in the DOM, so
// heading navigation lands on it, and CSS moves the dates into the left
// column on wide screens.
function JobEntry({ job }: { job: Job }) {
  return (
    <article className="log-row">
      <h3 className="log-title">{job.org}</h3>
      <p className="log-sub">{job.role}</p>
      <p className="log-meta">
        {/* "to" stays with the end, so a range that wraps in the tablet's
            narrower label column breaks after the start month. */}
        <MonthTime value={job.start} /> to{'\u00a0'}
        {job.end ? <MonthTime value={job.end} /> : 'Present'}
      </p>
      <LogText paragraphs={job.paragraphs} />
      {job.link && (
        <p className="log-link">
          <TextLink href={job.link.href}>{job.link.label}</TextLink>
        </p>
      )}
      {job.stack && <p className="log-stack">{stackList(job.stack)}</p>}
    </article>
  );
}

function Work() {
  return (
    <section className="section" id="work">
      <h2 className="section-title">Work</h2>

      {JOBS.map((job) => (
        <JobEntry key={job.org} job={job} />
      ))}

      {/* Titled by the degree, with its date in the left column like a job's. */}
      <article className="log-row">
        <h3 className="log-title">{EDUCATION.degree}</h3>
        <p className="log-sub">
          {EDUCATION.school}, {EDUCATION.gpa}
        </p>
        <p className="log-meta">
          <MonthTime value={EDUCATION.end} />
        </p>
        <LogText paragraphs={EDUCATION.paragraphs} />
      </article>

      {/* With two columns each line labels itself in the left one, like a
          job's dates, so the heading is for screen readers. Where the log
          stacks, the labels sit above their lists in the gray mono of the
          degree's date, so the heading shows, or the lines read as more of
          the degree. */}
      <div className="log-row">
        <h3 className="log-title visually-hidden-wide">Stack</h3>
        <dl className="stack">
          {STACK.map((line) => (
            <div key={line.label} className="stack-line">
              <dt>{line.label}</dt>
              <dd>
                {stackList(line.items)}
                {/* The parens stay on the link's line: its tap area makes it
                    an inline-block, which a line could otherwise break
                    beside. */}
                {line.proof && (
                  <>
                    {' '}
                    <span className="nowrap">
                      (
                      <a className="link meta-link" href={line.proof.href}>
                        {line.proof.label}
                      </a>
                      )
                    </span>
                  </>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Work;
