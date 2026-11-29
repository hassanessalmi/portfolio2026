import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import GlassCard from '../components/ui/GlassCard';

const Projects = () => {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('all');
  const categories = ['all', 'frontend', 'backend', 'fullstack', 'ai'];
  const projects = t('projects.items', { returnObjects: true });
  const filtered = filter === 'all' ? projects : projects.filter(project => project.category === filter);

  return (
    <div className="container mx-auto px-6 section-shell">
      <h2 className="text-4xl font-bold text-center gradient-text mb-10 leading-tight">{t('projects.title')}</h2>
      <div className="flex flex-wrap justify-center gap-3 mb-14">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setFilter(category)}
            className={`px-5 py-2 rounded-full font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900 ${filter === category ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-gray-200/80 dark:bg-gray-700/80 hover:bg-gray-300 dark:hover:bg-gray-600'}`}
          >
            {t(`projects.filters.${category}`)}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map(project => (
          <GlassCard key={project.id} className="group overflow-hidden">
            <div className="overflow-hidden rounded-xl mb-5 bg-gray-100 dark:bg-gray-800">
              <img src={project.image} alt={project.title} className="w-full h-48 object-cover transition duration-500 group-hover:scale-105" />
            </div>
            <h3 className="text-2xl font-bold mb-3 leading-tight text-gray-950 dark:text-white">{project.title}</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-5 leading-6">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-5">
              {project.tech.map(tech => <span key={tech} className="tech-pill text-xs px-2.5 py-1 rounded-full font-medium">{tech}</span>)}
            </div>
            <div className="flex gap-3 text-sm font-semibold">
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:text-purple-600 dark:hover:text-purple-300 transition">{t('projects.view_code')}</a>
              {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className="text-purple-600 dark:text-purple-400 hover:text-blue-600 transition">{t('projects.live_demo')}</a>}
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
};

export default Projects;
