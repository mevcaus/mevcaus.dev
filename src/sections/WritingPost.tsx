import { useRef } from 'react';
import { POSTS, postBySlug, type Post } from '../data/posts';
import type { PostSlug } from '../data/postIndex';
import { PROJECTS } from '../data/projects';
import { githubRepoUrl } from '../data/contact';
import { pageTitle } from '../data/site';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useScrollStops } from '../hooks/useScrollStops';
import { useHashScroll } from '../hooks/useHashScroll';
import HiringAsk from '../components/HiringAsk';
import PostAside from '../components/PostAside';
import PostBlocks from '../components/PostBlocks';
import PostContents from '../components/PostContents';
import TextLink from '../components/TextLink';
import './WritingPost.css';

/** What the next post is about (its preview or description), which its
    "Read next" link points to. */
const NEXT_DEK_ID = 'post-next-dek';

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

function WritingPost({ slug }: { slug: PostSlug }) {
  const post = postBySlug(slug);

  useDocumentTitle(pageTitle(post.title));
  const body = useRef<HTMLDivElement>(null);
  useScrollStops(body, '.post-code pre', slug);
  // A shared link to the update heading jumps there instead of gliding
  // through the whole post.
  useHashScroll();

  const next = nextPost(post);
  const code = projectRepo(post);

  return (
    <article className="section post">
      <header className="post-header">
        <h1 className="post-title">{post.title}</h1>
        {/* The same line /writing shows, for a reader who arrives from a link. */}
        <p className="post-dek">{post.description}</p>
        {/* A post about one of my projects says where I work; the
            Truckstop post's title already does. */}
        <PostAside date={post.date} updated={post.updated} repo={code?.repo ?? null} job={post.project !== undefined} />
        <PostContents blocks={post.body} />
      </header>

      <div className="post-body" ref={body}>
        <PostBlocks blocks={post.body} date={post.date} updated={post.updated} />
      </div>

      <HiringAsk question={post.question} roleAbove />
      {/* This post's code, then the next post with its preview, or else the
          line /writing shows for it (so a reader knows what it's about
          before leaving this one), then the way into the rest of the site.
          No Contact link: it only led to what the ask right above gives
          (the address, and Copy for a reader with no mail app), and
          LinkedIn is in the site footer under it. Reader view leaves these
          out and ends on the ask: the class names no "post", which would
          score them as content and keep them on a short post. */}
      <footer className="way-back">
        {code && (
          <p>
            <TextLink href={githubRepoUrl(code.repo)}>{code.name} on GitHub</TextLink>
          </p>
        )}
        {next && (
          <div className="post-next">
            <TextLink href={`/writing/${next.slug}`} describedBy={NEXT_DEK_ID}>
              Read next: {next.title}
            </TextLink>
            <p className="post-next-dek" id={NEXT_DEK_ID}>
              {next.preview ?? next.description}
            </p>
          </div>
        )}
        {/* A reader who arrived from a shared link finds who I am here,
            since a phone's header shows only the mark. */}
        <p>
          <TextLink href="/">More about me</TextLink>
        </p>
      </footer>
    </article>
  );
}

export default WritingPost;
