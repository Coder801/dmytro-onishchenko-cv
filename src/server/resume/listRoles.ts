/**
 * Curated list of role slugs shown on the sitemap as standalone disciplines
 * (`/roles/<slug>`), as opposed to `listApplications`, which discovers
 * per-job overrides by scanning the filesystem.
 */
export const DISCIPLINE_ROLES = [
  "fullstack",
  "senior-frontend",
  "ai-engineer",
  "junior-embedded-software-engineer",
  "3d-designer",
  "3d-modeling-specialist",
] as const;

export const listRoles = (): string[] => [...DISCIPLINE_ROLES];
