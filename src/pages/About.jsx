import { useTranslation } from 'react-i18next';
import GlassCard from '../components/ui/GlassCard';
import Timeline from '../components/Timeline';

const About = () => {
  const { t } = useTranslation();

  return (
    <div className="container mx-auto px-6 section-shell space-y-16">
      <h2 className="text-4xl font-bold text-center gradient-text leading-tight">{t('about.title')}</h2>
      <div className="grid md:grid-cols-2 gap-12">
        <GlassCard>
          <p className="text-lg leading-8 text-gray-700 dark:text-gray-200">{t('about.description')}</p>
          <p className="mt-6 font-semibold leading-7 text-blue-600 dark:text-blue-400">{t('about.career_goal')}</p>
        </GlassCard>
        <GlassCard>
          <h3 className="text-2xl font-semibold mb-5 leading-tight">{t('about.soft_skills_title')}</h3>
          <div className="flex flex-wrap gap-2">
            {t('about.soft_skills', { returnObjects: true }).map(skill => (
              <span key={skill} className="tech-pill px-3 py-1.5 rounded-full text-sm font-medium">{skill}</span>
            ))}
          </div>
        </GlassCard>
      </div>
      <div>
        <h3 className="text-3xl font-semibold mb-10 text-center leading-tight">{t('cv.experience')}</h3>
        <Timeline items={t('experience.items', { returnObjects: true })} />
      </div>
    </div>
  );
};

export default About;
