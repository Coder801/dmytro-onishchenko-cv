/**
 * Readable profile address for the resume text, e.g.
 * "https://www.linkedin.com/in/name/" -> "linkedin.com/in/name".
 * A bare handle ("Coder801") does not tell ATS parsers which site it is on.
 */
export const formatProfileUrl = (link: string) =>
  link
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/\/+$/, "");
