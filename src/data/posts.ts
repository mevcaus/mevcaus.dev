import { LOAD_BOARD_DIAGRAM } from './diagrams';
import type { DiagramSpec } from './diagrams';
import { TRUCKSTOP_ROUTE } from './truckstopRoute';
import buildTreeRecursively from './snippets/build-tree-recursively.java?highlight';
import populateNodeFromFileSystem from './snippets/populate-node-from-file-system.java?highlight';
import populateNodeMetadata from './snippets/populate-node-metadata.java?highlight';
import uploadMetadataCatch from './snippets/upload-metadata-catch.java?highlight';
import { sectionId } from '../utils/sectionId';
import { POST_INDEX, updateId, updateTitle } from './postIndex';
import type { PostMeta, PostSlug, UpdateMonth } from './postIndex';

export interface PostCodeBlock {
  type: 'code';
  language: string;
  filename?: string;
  /** Highlighted HTML: import the code file with `?highlight` (vite.config.ts). */
  content: string;
}

export interface PostParagraph {
  type: 'paragraph';
  /** Plain text. Wrap identifiers in backticks to show them as code. */
  content: string;
}

export interface PostHeading {
  type: 'heading';
  content: string;
}

/** Where a later update to the post starts: a heading, "Update, December
    2026", from the post's `updated` month (postIndex.ts). The post's top
    links to it. A post with `updated` has exactly one; without, none. */
export interface PostUpdate {
  type: 'update';
}

/** A route line, the steps something takes in order, drawn inside a post. */
export interface PostRoute {
  type: 'route';
  stops: readonly string[];
  /** The caption above the line, and what a screen reader hears first. */
  label: string;
}

/** A small diagram from diagrams.ts, in the prose column. */
export interface PostDiagram {
  type: 'diagram';
  spec: DiagramSpec;
}

export type PostBlock = PostCodeBlock | PostParagraph | PostHeading | PostUpdate | PostRoute | PostDiagram;

export interface Post extends PostMeta {
  body: PostBlock[];
}

// Each post's body, by slug. The titles, dates, and descriptions are in
// postIndex.ts, so the home page can list posts without loading these.
// Record<PostSlug, ...> makes a missing or extra body a type error.
const BODIES: Record<PostSlug, PostBlock[]> = {
  'shipping-a-feature-end-to-end': [
    {
      type: 'paragraph',
      content:
        "I shipped a phone field on customer accounts to production in about 6\u00a0weeks, as a software engineering intern at Truckstop. The company makes software for freight carriers and brokers.",
    },
    {
      type: 'paragraph',
      content:
        "I didn't know .NET or Angular when I started, and learned both on the job. C# is close to Java, so the language came fast. The hard part is learning a large codebase.",
    },
    {
      type: 'route',
      stops: TRUCKSTOP_ROUTE,
      label: "The phone field's route",
    },
    {
      type: 'paragraph',
      content:
        'The field starts in Salesforce and gets copied into the company database. A producer publishes a Kafka event, and a consumer reads that event and saves it to the database. On the other end, the Angular frontend reads the field through GraphQL queries.',
    },
    {
      type: 'heading',
      content: 'Add the field, then send it',
    },
    {
      type: 'paragraph',
      content:
        "If a transaction writes a field the database doesn't have yet, the whole transaction fails. A write that leaves the field out still works, and the database fills in null. So I updated the SQL and made sure every database had the new field before anything sent it.",
    },
    {
      type: 'heading',
      content: "The join we didn't ship",
    },
    // The decision at a glance, before the story behind it.
    {
      type: 'diagram',
      spec: LOAD_BOARD_DIAGRAM,
    },
    // Work's note gives these facts in short; this tells them as the trade
    // they were, in different words (scripts/smoke.mjs checks).
    {
      type: 'paragraph',
      content:
        "Some loads on Truckstop's load board show no contact method, and the team wanted them hidden. I wrote the SQL to do it. Testing put the extra join at about 200\u00a0ms, on a page that already takes about 1,200\u00a0ms to load.",
    },
    {
      type: 'paragraph',
      content:
        "Hiding them meant a slower page for every visitor, for the sake of fewer than 20 active loads. So the team kept showing them. That's not ideal for the people using the board, but the trade wasn't worth it.",
    },
  ],
  'two-sources-of-truth-zero-reconciliation': [
    {
      type: 'paragraph',
      content:
        'JavaDropbox, a self-hosted file storage app I built, already had a fully working file browser by the time I added PostgreSQL. It walked the serving directory on every request, built a tree, and displayed everything it found. No database. No metadata table. The tree builder was pure filesystem:',
    },
    {
      type: 'code',
      language: 'java',
      filename: 'FileServingService.java',
      content: buildTreeRecursively,
    },
    {
      type: 'paragraph',
      content:
        'This worked fine until I needed to know who uploaded a file. The filesystem can tell you when a file was created and when it was last modified, but it has no concept of "who." I needed a `file_metadata` table for ownership, audit history, and eventually version tracking. What I didn\'t have was a migration path for the files already sitting on disk.',
    },
    {
      type: 'heading',
      content: 'What I ruled out',
    },
    {
      type: 'paragraph',
      content:
        'The straightforward approach would be to make the database the sole source of truth. Every file listing comes from `SELECT * FROM file_metadata`. One source, clean queries (you can make this work with `findAll` and build the tree in memory, or use recursive CTEs). But this breaks immediately for a self-hosted file storage app. Users can drop files into the serving directory through their OS file manager, through scp, through a mounted drive. Any file placed on disk without going through the upload API has no metadata row. Under a database-only model, that file is invisible. It exists on disk but never shows up in the UI.',
    },
    {
      type: 'paragraph',
      content:
        "The opposite approach, staying filesystem-only, doesn't hold either. `BasicFileAttributes` gives you `creationTime` and `lastModifiedTime`, but these values aren't stable. Copy a file from one volume to another and the creation time resets to the copy timestamp. Move it within the same volume and it might preserve the original. The behavior varies by OS and filesystem. More importantly, there's no ownership field to read. Audit history is impossible.",
    },
    {
      type: 'paragraph',
      content:
        "I considered two structured alternatives before landing on what's in the codebase now.",
    },
    {
      type: 'paragraph',
      content:
        "The first was a startup reconciliation scan: walk the entire directory tree when the application boots, compare it against `file_metadata`, and create rows for anything missing. This handles pre-existing files, but it means the first request after boot blocks on a potentially slow scan. Worse, it doesn't handle files added while the app is running. You'd need periodic re-scans, which is polling the filesystem and hoping nothing slips through between intervals. For a side project with one user, the complexity wasn't justified.",
    },
    {
      type: 'paragraph',
      content:
        "The second was Java's `WatchService` for real-time sync: register a filesystem watcher on the serving directory and react to create/modify/delete events by updating the database. In theory this keeps the two systems in lockstep. In practice, `WatchService` on macOS uses polling under the hood, not native filesystem events. It's unreliable for large directory trees, and when its queue overflows it drops events and only sends an `OVERFLOW` event, so you'd need a full rescan anyway. I didn't want to build the core metadata system on a notification mechanism I couldn't trust to deliver every event.",
    },
    {
      type: 'heading',
      content: 'What I built',
    },
    {
      type: 'paragraph',
      content:
        'What I actually built: filesystem for existence, database for enrichment. The directory tree is always constructed by walking the real filesystem. For each node, the code checks whether a `FileMetadata` row exists. If it does, timestamps and ownership come from PostgreSQL. If it doesn\'t, the code falls back to `BasicFileAttributes` and labels the owner "system".',
    },
    {
      type: 'paragraph',
      content: 'The branching lives in one method:',
    },
    {
      type: 'code',
      language: 'java',
      filename: 'FileServingService.java',
      content: populateNodeMetadata,
    },
    {
      type: 'paragraph',
      content:
        'This runs once per file, per tree build. Every call to `/api/files` walks the filesystem and enriches each node individually. The fallback path reads OS-level attributes:',
    },
    {
      type: 'code',
      language: 'java',
      filename: 'FileServingService.java',
      content: populateNodeFromFileSystem,
    },
    {
      type: 'paragraph',
      content:
        'This design means no file is ever invisible. Anything on disk shows up. Files uploaded through the API get full metadata. Files placed externally get degraded metadata, owner shows "system" instead of a username, but they still render. The two populations look identical in the UI except for that one field.',
    },
    {
      type: 'heading',
      content: "What I don't love",
    },
    {
      type: 'paragraph',
      content:
        "The part I'm least satisfied with is what happens when the database write fails during upload. A file can be successfully copied to disk and then fail to get a metadata row. The user sees a successful upload. The file appears in the tree on the next refresh. But it has no owner, no history record, no version tracking. It just silently falls into the filesystem-only fallback path. The code catches the exception and continues:",
    },
    {
      type: 'code',
      language: 'java',
      filename: 'FileServingService.java',
      content: uploadMetadataCatch,
    },
    {
      type: 'paragraph',
      content:
        'That comment has been in the code since the initial database integration commit, which I pushed with the message "initial database init and tables created, also added tracking metadata in methods, not ready for merge into main." The "or should i?" is the actual decision I never resolved. I chose to prioritize the file operation succeeding over metadata consistency, because for a self-hosted file storage app, losing the file is worse than losing the record of the file. But I don\'t love it.',
    },
    {
      type: 'paragraph',
      content:
        "There are other gaps I know about. The `listFiles` method, which powers the older flat-listing endpoint, uses pure filesystem with zero metadata enrichment. The `getDirectoryTree` method, which powers the current tree view, uses the dual-source approach. Two listing paths in the same service class, two different metadata strategies. Directory deletion calls `recordDeletion` for the top-level directory but doesn't cascade to clean up `FileMetadata` rows for files that were inside it. Those orphaned rows accumulate in the database, pointing to paths that no longer exist on disk, and nothing ever cleans them up.",
    },
    {
      type: 'paragraph',
      content:
        "There's also an N+1 query problem. `populateNodeMetadata` calls `fileMetadataRepository.findByPath(currentPath)` once per node. A directory with 200 files fires 200 individual SELECT queries during a single tree build. A batch query, something like `findByPathIn(Set<String> paths)`, would collapse that to one round trip. I haven't done it because the current query count hasn't caused visible latency at the scale I use the app. It will if the directory grows.",
    },
    {
      type: 'paragraph',
      content:
        'The right next step is probably a lightweight reconciliation on boot: walk the filesystem, flag any `FileMetadata` rows whose paths don\'t resolve to real files, create stub rows for files on disk that have no metadata. Not a full bidirectional sync, just enough to narrow the gap between the two sources over time. Unlike the scan I ruled out, it wouldn\'t be how the database learns about files, only a cleanup for what slips through, so it could run in the background instead of blocking the first request. I haven\'t built it because the current approach works well enough for one user on one machine. But "works well enough" is the kind of thing that ages poorly, and I\'d rather have written it down here than discover it later.',
    },
    {
      type: 'update',
    },
    {
      type: 'paragraph',
      content:
        "I went a different way. The database is now the list of what exists: the file tree comes from the account's rows in one query, so the N+1 above is gone. Deleting a folder removes the metadata and versions of everything inside it, so rows no longer outlive their files. Files copied into an account's folder outside the app come in when an admin runs an import, and on startup the app cleans up what a crash leaves behind.",
    },
  ],
};

/** A section of a post: its heading's words and id. */
export interface PostSection {
  id: string;
  title: string;
}

/** A post's sections in order, each heading and then the update (left
    out when `updated` is), with the ids PostBlocks gives them. The "On this
    page" list (PostContents) is built from this, and so is the check below. */
export function postSections(body: readonly PostBlock[], updated: UpdateMonth | undefined): PostSection[] {
  return body.flatMap((block) => {
    if (block.type === 'heading') return [{ id: sectionId(block.content), title: block.content }];
    if (block.type === 'update' && updated) return [{ id: updateId(updated), title: updateTitle(updated) }];
    return [];
  });
}

// Newest first, in POST_INDEX order. A post's `updated` month and its
// update block come together, so the top's "Updated" link always has a
// heading to land on, and every section's id is its own and not empty, so
// a link in "On this page" can't land on the wrong one. A mismatch throws
// here, which fails the build.
export const POSTS: Post[] = POST_INDEX.map((entry) => {
  const meta: PostMeta = entry;
  const body = BODIES[entry.slug];
  const blocks = body.filter((block) => block.type === 'update').length;
  if (blocks !== (meta.updated ? 1 : 0)) {
    const found = blocks === 1 ? '1 update block' : `${blocks} update blocks`;
    throw new Error(`${meta.slug}: updated is ${meta.updated ?? 'unset'}, and the body has ${found}`);
  }
  const ids = postSections(body, meta.updated).map((section) => section.id);
  const bad = ids.find((id, i) => id === '' || ids.indexOf(id) !== i);
  if (bad !== undefined) throw new Error(`${meta.slug}: a heading's id is empty or repeated ("${bad}")`);
  return { ...meta, body };
});

/** Each post by its slug. POSTS has one post per POST_INDEX entry, so every
    PostSlug has one here. */
const POSTS_BY_SLUG = Object.fromEntries(POSTS.map((post) => [post.slug, post])) as Record<PostSlug, Post>;

/** A post by its slug. routes.ts matches only real slugs, so a post page
    always has one. */
export function postBySlug(slug: PostSlug): Post {
  return POSTS_BY_SLUG[slug];
}
