import { isEmpty } from "lodash";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { Section } from "@/components/Section";
import type { SkillCategory } from "@/types/resume";
import { Chip } from "@/ui/Chip";
import { Typography } from "@/ui/Typography";

import styles from "./styles.module.scss";

type SkillsSectionProps = {
  skills: string[];
  categories?: SkillCategory[];
};

/**
 * Categories only define the order of skills: they are rendered as one flat
 * list without labels, so the section looks the same as a plain skills list.
 */
export const SkillsSection: FC<SkillsSectionProps> = ({
  skills,
  categories,
}) => {
  const { t } = useTranslation("common");

  const items =
    categories && !isEmpty(categories)
      ? [...new Set(categories.flatMap((category) => category.skills))]
      : skills;

  return (
    <Section title={t("skills")}>
      <Typography className={styles.skills}>
        {items.map((skill) => (
          <Chip key={skill} className={styles.skill}>
            {skill}
          </Chip>
        ))}
      </Typography>
    </Section>
  );
};
