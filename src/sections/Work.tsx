import { EDUCATION, JOBS, STACK } from '../data/experience';
import type { Job, JobStory, Month } from '../data/experience';
import { formatMonth } from '../utils/date';
import Diagram from '../components/marks/Diagram';
import InlineText from '../components/InlineText';
import TextLink from '../components/TextLink';
import { stackList } from '../utils/stackList';
import './Work.css';

function MonthTime({ value }: { value: Month }) {
  return <time dateTime={value}>{formatMonth(value)}</time>;
}

// A fragment, not a wrapper: each paragraph is its own item in the row's
// grid. A labeled one gets a small heading, styled like a project's "What
// I'd change", and its drawing if it has one. With `lead`, the first
// paragraph reads in ink, like a project's summary.
function LogText({
  paragraphs,
  lead = false,
}: {
  paragraphs: (string | JobStory)[];
  lead?: boolean;
}) {
  return (
    <>
      {paragraphs.map((paragraph, index) =>
        typeof paragraph === 'string' ? (
          <p key={paragraph} className={lead && index === 0 ? 'log-text log-lead' : 'log-text'}>
            <InlineText text={paragraph} />
          </p>
        ) : (
          <div key={paragraph.text} className="log-note">
            <h4>{paragraph.label}</h4>
            <p>
              <InlineText text={paragraph.text} />
            </p>
            {paragraph.diagram && (
              <div className="log-note-diagram">
                <Diagram spec={paragraph.diagram} />
              </div>
            )}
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
        <MonthTime value={job.start} /> to{' '}
        {job.end ? <MonthTime value={job.end} /> : 'Present'}
      </p>
      <LogText paragraphs={job.paragraphs} lead />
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
