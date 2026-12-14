import { EDUCATION, JOBS, STACK } from '../data/experience';
import type { Job, Month } from '../data/experience';
import { formatMonth } from '../utils/date';
import './Work.css';

function MonthTime({ value }: { value: Month }) {
  return <time dateTime={value}>{formatMonth(value)}</time>;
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
      {job.paragraphs.map((text) => (
        <p key={text} className="log-text">
          {text}
        </p>
      ))}
      {job.link && (
        <p className="log-link">
          <a className="text-link" href={job.link.href}>
            {job.link.label}
          </a>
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

      <article className="log-row">
        <h3 className="log-title">{EDUCATION.degree}</h3>
        <p className="log-sub">{EDUCATION.school}</p>
        <p className="log-meta">
          <MonthTime value={EDUCATION.end} />
        </p>
        <p className="log-text">{EDUCATION.note}</p>
      </article>

      <div className="log-row">
        <h3 className="log-title">Stack</h3>
        <dl className="stack">
          {STACK.map((line) => (
            <div key={line.label} className="stack-line">
              <dt>{line.label}</dt>
              <dd>{line.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Work;
