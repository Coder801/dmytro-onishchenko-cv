import type { IconNames } from "@/ui/SvgIcon/constants";

export type SummaryItem = {
  label: string;
  description?: string;
  chips?: string[];
  details?: string[];
};

export type Summary = {
  title: string;
  intro: string;
  items: SummaryItem[];
};

export type WorkHistory = {
  company: string;
  position: string;
  date: [string, string?];
  skills?: string[];
  description: string;
  keyAchievements?: string[];
};

export type Education = {
  institution: string;
  date: [string, string?];
  field: string;
  degree: string;
};

export type Achievement = {
  title: string;
  description?: string;
  organization?: string;
};

export type Language = {
  code: string;
  language: string;
  level: string;
};

export type SkillCategory = {
  category: string;
  skills: string[];
};

export type AdditionalSkillItem = {
  title: string;
  description?: string;
};

export type AdditionalSkills = {
  title?: string;
  skills: string[];
  items: AdditionalSkillItem[];
};

export type ResumeLayout = {
  workHistoryAtEnd?: boolean;
};

export type HobbyItem = {
  title: string;
  description?: string;
};

export type ProfileInfo = {
  name: {
    first: string;
    last: string;
  };
  position: string;
  location: string;
  phone: string;
  email: string;
  skills: string[];
  allSkills: string[];
  skillsByCategory?: SkillCategory[];
  social: Array<{
    icon: IconNames;
    label: string;
    link: string;
  }>;
};

export type Resume = {
  profile: ProfileInfo;
  summary: Summary;
  workHistory: WorkHistory[];
  education: Education[];
  achievements: Achievement[];
  languages: Language[];
  additionalSkills?: AdditionalSkills;
  hobbies?: HobbyItem[];
  layout?: ResumeLayout;
};

export type DeepPartial<T> = T extends object
  ? { [K in keyof T]?: DeepPartial<T[K]> }
  : T;

export type ResumeOverride = DeepPartial<Resume> & {
  /**
   * Entries placed before the inherited `workHistory` (e.g. a job that only
   * belongs to one role). Applied after the layer's own `workHistory`, if any.
   */
  workHistoryPrepend?: WorkHistory[];
};
