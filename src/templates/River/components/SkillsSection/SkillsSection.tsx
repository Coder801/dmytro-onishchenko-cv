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

const SkillChips: FC<{ skills: string[] }> = ({ skills }) => (
  <Typography className={styles.skills}>
    {skills.map((skill) => (
      <Chip key={skill} className={styles.skill}>
        {skill}
      </Chip>
    ))}
  </Typography>
);

export const SkillsSection: FC<SkillsSectionProps> = ({
  skills,
  categories,
}) => {
  const { t } = useTranslation("common");

  return (
    <Section title={t("skills")}>
      {categories && !isEmpty(categories) ? (
        <div className={styles.categories}>
          {categories.map((category) => (
            <div key={category.category} className={styles.category}>
              <Typography className={styles.categoryTitle} tag="h5">
                {category.category}
              </Typography>
              <SkillChips skills={category.skills} />
            </div>
          ))}
        </div>
      ) : (
        <SkillChips skills={skills} />
      )}
    </Section>
  );
};
