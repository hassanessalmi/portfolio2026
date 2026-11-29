import { useTranslation } from 'react-i18next';
import GlassCard from '../components/ui/GlassCard';

const Certifications = () => {
  const { t } = useTranslation();
  const certifications = t('certifications.items', { returnObjects: true });

  return (
    <div className="container mx-auto px-6 section-shell">
      <h2 className="text-4xl font-bold text-center gradient-text mb-14 leading-tight">{t('certifications.title')}</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certifications.map(cert => (
          <GlassCard key={cert.id} className="text-center">
            <div className="text-4xl mb-3">🏅</div>
            <h3 className="text-xl font-bold leading-tight">{cert.name}</h3>
            <p className="mt-2 text-gray-600 dark:text-gray-400">{cert.platform}</p>
            <p className="text-sm text-gray-500">{cert.date}</p>
            <a href={cert.verify_url} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-purple-600 dark:hover:text-purple-300 transition">{t('certifications.verify')} →</a>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};

export default Certifications;
