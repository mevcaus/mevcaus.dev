export interface SiteLink {
  label: string;
  /** Paths starting with "/" stay in the app. */
  href: string;
  /** Read after the label by screen readers only, when the same label goes
      to different places on one page (two "Code on GitHub" links). */
  hiddenContext?: string;
}
