import { useTranslation } from 'react-i18next';
import SkillCard from '../components/ui/SkillCard';

const Skills = () => {
  const { t } = useTranslation();
  const categories = [
    { key: 'frontend', icon: 'FE', accent: 'blue' },
    { key: 'backend', icon: 'BE', accent: 'emerald' },
    { key: 'database', icon: 'DB', accent: 'amber' },
    { key: 'devops', icon: 'Ops', accent: 'slate' },
  ];

  return (
    <div className="container mx-auto px-6 section-shell">
      <div className="mx-auto mb-14 max-w-3xl text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-blue-600 dark:text-blue-300">
          {t('skills.eyebrow')}
        </p>
        <h2 className="text-4xl font-bold gradient-text leading-tight">{t('skills.title')}</h2>
        <p className="mt-4 text-base leading-7 text-gray-600 dark:text-gray-300">
          {t('skills.description')}
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {categories.map(category => (
          <SkillCard
            key={category.key}
            title={t(`skills.categories.${category.key}`)}
            skills={t(`skills.items.${category.key}`, { returnObjects: true })}
            icon={category.icon}
            accent={category.accent}
          />
        ))}
      </div>
    </div>
  );
};

export default Skills;
