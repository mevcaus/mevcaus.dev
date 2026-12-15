import { githubRepoUrl } from '../data/contact';
import './RepoLink.css';

/**
 * A public repo named in small type (mevcaus/JavaDropbox), linked so the code
 * is one click from the top of what it belongs to. The visible text starts
 * the link's name, so voice control users can say what they see.
 */
function RepoLink({ repo }: { repo: string }) {
  return (
    <a className="link meta-link" href={githubRepoUrl(repo)}>
      {repo}
      <span className="visually-hidden"> on GitHub</span>
    </a>
  );
}

export default RepoLink;
