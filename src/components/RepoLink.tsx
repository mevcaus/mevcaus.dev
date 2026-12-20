import { githubRepoUrl } from '../data/contact';

/**
 * A public repo named in small type (mevcaus/JavaDropbox), linked so the code
 * is one click from the top of what it belongs to. The visible text starts
 * the link's name, so voice control users can say what they see.
 */
function RepoLink({ repo }: { repo: string }) {
  // With large text on a narrow phone the path can be wider than the line,
  // so it may break after the slash. The label keeps the name exact, since
  // Chromium reads the break as a space.
  const [owner, name] = repo.split('/');
  return (
    <a className="link meta-link" href={githubRepoUrl(repo)} aria-label={`${repo} on GitHub`}>
      {owner}/<wbr />
      {name}
    </a>
  );
}

export default RepoLink;
