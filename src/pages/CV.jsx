import { useTranslation } from 'react-i18next';
import GlassCard from '../components/ui/GlassCard';
import Button from '../components/ui/Button';
import Timeline from '../components/Timeline';
import SkillCard from '../components/ui/SkillCard';

const CV = () => {
  const { t } = useTranslation();
  const education = t('education.items', { returnObjects: true });
  const skillHighlights = [
    { key: 'frontend', icon: '⚛️', color: 'text-blue-400' },
    { key: 'backend', icon: '🚀', color: 'text-green-400' },
  ];

  return (
    <div className="container mx-auto px-6 section-shell">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-5 mb-12">
        <div>
          <h2 className="text-4xl font-bold gradient-text leading-tight">{t('cv.title')}</h2>
          <p className="mt-3 text-gray-600 dark:text-gray-300 leading-7">{t('cv.summary')}</p>
        </div>
        <Button onClick={() => window.open('/cv.pdf', '_blank')}>{t('cv.download')} 📄</Button>
      </div>

      <GlassCard className="mb-12">
        <h3 className="text-2xl font-semibold mb-8 leading-tight">{t('cv.experience')}</h3>
        <Timeline items={t('experience.items', { returnObjects: true })} />
      </GlassCard>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {skillHighlights.map(category => (
          <SkillCard
            key={category.key}
            title={t(`skills.categories.${category.key}`)}
            skills={t(`skills.items.${category.key}`, { returnObjects: true })}
            icon={category.icon}
            color={category.color}
          />
        ))}
      </div>

      <GlassCard>
        <h3 className="text-2xl font-semibold mb-6 leading-tight">{t('cv.education')}</h3>
        <div className="grid gap-4">
          {education.map(item => (
            <div key={`${item.degree}-${item.period}`} className="rounded-xl border border-gray-200/80 dark:border-gray-700/80 bg-white/45 dark:bg-white/5 p-4">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <span className="font-bold leading-tight text-gray-950 dark:text-white">{item.degree}</span>
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">{item.period}</span>
              </div>
              <p className="mt-1 text-gray-600 dark:text-gray-300">{item.school}</p>
              {item.description && <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">{item.description}</p>}
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default CV;
