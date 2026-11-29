import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="py-8 text-center text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-6">
        <div className="flex justify-center gap-6 mb-4">
          <a href={t('contact.links.github')} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition">{t('footer.github')}</a>
          <a href={t('contact.links.linkedin')} target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition">{t('footer.linkedin')}</a>
          <a href={`mailto:${t('contact.email')}`} className="hover:text-blue-400 transition">{t('footer.email')}</a>
        </div>
        <p>{t('footer.copyright')}</p>
      </div>
    </footer>
  );
};

export default Footer;
