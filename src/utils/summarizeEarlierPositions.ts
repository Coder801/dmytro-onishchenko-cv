import type { WorkHistory } from "@/types/resume";

export type EarlierPositionsSummary = {
  /** Position of the most recent of the items */
  position: string;
  /** Unique companies, most recent first */
  companies: string[];
  /** Years from the earliest start to the latest end, e.g. "2011-2020" */
  period: string;
};

const yearOf = (date?: string) => (date ? date.slice(0, 4) : "");

/**
 * One-line summary of the work history items hidden in the short CV, so the
 * whole career stays in the text (ATS parsers compute the total experience
 * from the listed dates). Items are expected most recent first.
 */
export const summarizeEarlierPositions = (
  items: WorkHistory[],
): EarlierPositionsSummary | null => {
  if (items.length === 0) {
    return null;
  }

  const companies = [...new Set(items.map((item) => item.company))];
  const years = items
    .flatMap(({ date: [start, end] }) => [yearOf(start), yearOf(end)])
    .filter(Boolean)
    .sort();
  const from = years[0];
  const to = years[years.length - 1];

  return {
    position: items[0].position,
    companies,
    period: from === to ? from : `${from}-${to}`,
  };
};
