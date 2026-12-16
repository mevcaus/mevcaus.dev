import { useRef } from 'react';
import { Link, Redirect } from '../router';
import { POSTS, type Post } from '../data/posts';
import { PROJECTS } from '../data/projects';
import { githubRepoUrl } from '../data/contact';
import { SITE_TITLE, pageTitle } from '../data/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useScrollStops } from '../hooks/useScrollStops';
import { useHashScroll } from '../hooks/useHashScroll';
import HiringAsk from '../components/HiringAsk';
import PostAside from '../components/PostAside';
import PostBlocks from '../components/PostBlocks';
import './WritingPost.css';

/** The next older post, or the newest after the oldest, so a reader who
    finishes one is pointed at another. None if there's only one. */
function nextPost(post: Post): Post | null {
  if (POSTS.length < 2) return null;
  return POSTS[(POSTS.indexOf(post) + 1) % POSTS.length];
}

/** The post's project, if it has a public repo to link. */
function projectRepo(post: Post): { name: string; repo: string } | null {
  const project = PROJECTS.find((p) => p.id === post.project);
  if (!project || !('repo' in project.source)) return null;
  return { name: project.name, repo: project.source.repo };
}

function WritingPost({ slug }: { slug: string }) {
  const post = POSTS.find((p) => p.slug === slug);

  // Hooks run before the early return; an unknown slug redirects to
  // /writing, which sets its own title.
  useDocumentTitle(post ? pageTitle(post.title) : SITE_TITLE);
  const body = useRef<HTMLDivElement>(null);
  useScrollStops(body, '.post-code pre', slug);
  // A shared link to the update heading jumps there instead of gliding
  // through the whole post.
  useHashScroll();

  if (!post) {
    return <Redirect to="/writing" />;
  }

  const next = nextPost(post);
  const code = projectRepo(post);

  return (
    <article className="section post">
      <header className="post-header">
        <h1 className="post-title">{post.title}</h1>
        {/* The same line /writing shows, for a reader who arrives from a link. */}
        <p className="post-dek">{post.description}</p>
        <PostAside date={post.date} updated={post.updated} repo={code?.repo ?? null} />
      </header>

      <div className="post-body" ref={body}>
        <PostBlocks blocks={post.body} updated={post.updated} />
      </div>

      <HiringAsk>
        <p className="post-links">
          {code && (
            <a className="text-link" href={githubRepoUrl(code.repo)}>
              {code.name} on GitHub
            </a>
          )}
          {next && (
            <Link className="text-link" to={`/writing/${next.slug}`}>
              Read next: {next.title}
            </Link>
          )}
          <Link className="text-link" to="/writing">
            All writing
          </Link>
          <Link className="text-link" to="/#contact">
            Contact
          </Link>
        </p>
      </HiringAsk>
    </article>
  );
}

export default WritingPost;
