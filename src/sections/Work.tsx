import { EDUCATION, JOBS, STACK } from '../data/experience';
import type { Job, Month } from '../data/experience';
import { formatMonth } from '../utils/date';
import LinkTo from '../components/LinkTo';
import './Work.css';

function MonthTime({ value }: { value: Month }) {
  return <time dateTime={value}>{formatMonth(value)}</time>;
}

// Each hyphenated word ("first-generation", "one-on-one") is kept whole, so
// a line never breaks at its hyphen. The split keeps the words at odd
// indexes.
function keepCompounds(text: string) {
  return text
    .split(/(\w+(?:-\w+)+)/)
    .map((piece, i) => (i % 2 === 1 ? <span key={i} className="nowrap">{piece}</span> : piece));
}

// A fragment, not a wrapper: each paragraph is its own item in the row's
// grid.
function LogText({ paragraphs }: { paragraphs: string[] }) {
  return (
    <>
      {paragraphs.map((text) => (
        <p key={text} className="log-text">
          {keepCompounds(text)}
        </p>
      ))}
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
        <MonthTime value={job.start} /> to{' '}
        {job.end ? <MonthTime value={job.end} /> : 'Present'}
      </p>
      <LogText paragraphs={job.paragraphs} />
      {job.link && (
        <p className="log-link">
          <LinkTo link={job.link} />
        </p>
      )}
      {job.stack && <p className="log-stack">{job.stack.join(', ')}</p>}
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

      {/* Titled like Stack below, so the degree doesn't read as a job. The
          GPA sits beside the degree, where a resume puts it. */}
      <article className="log-row education">
        <h3 className="log-title">Education</h3>
        <p className="log-sub">
          {EDUCATION.degree}, {EDUCATION.school}, {EDUCATION.gpa}
        </p>
        <p className="log-meta">
          <MonthTime value={EDUCATION.end} />
        </p>
        <LogText paragraphs={EDUCATION.paragraphs} />
      </article>

      <div className="log-row">
        <h3 className="log-title">Stack</h3>
        <dl className="stack">
          {STACK.map((line) => (
            <div key={line.label} className="stack-line">
              <dt>{line.label}</dt>
              {/* Lines break only between items, never inside one
                  ("JUnit 5", "Linux (systemd)"). */}
              <dd>{line.items.map((item) => item.replace(/ /g, '\u00a0')).join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Work;
