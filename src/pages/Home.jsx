import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Link as ScrollLink } from 'react-scroll';
import Button from '../components/ui/Button';
import GlassCard from '../components/ui/GlassCard';
import FadeInUp from '../components/animations/FadeInUp';
import RippleEffect from '../components/ui/RippleEffect';
import ParticleBurst from '../components/animations/ParticleBurst';
import profileImg from '/images/profile.png';
import secondaryImg from '/images/profile-secondary.jpg';
import SkillCard from '../components/ui/SkillCard';

const Home = () => {
  const { t } = useTranslation();
  const experience = t('experience.items', { returnObjects: true });
  const projects = t('projects.items', { returnObjects: true });
  const certifications = t('certifications.items', { returnObjects: true });
  const skillCategories = [
    { key: 'frontend', icon: '⚛️', color: 'text-blue-400' },
    { key: 'backend', icon: '🚀', color: 'text-green-400' },
    { key: 'database', icon: '🗄️', color: 'text-yellow-400' },
    { key: 'devops', icon: '🔧', color: 'text-purple-400' },
  ];

  return (
    <div className="overflow-x-hidden">
      <section id="home" className="min-h-[88vh] flex items-center justify-center relative overflow-hidden px-4 py-20">
        <motion.div
          className="absolute inset-0 -z-10 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-gray-900"
          animate={{ x: [0, -20, 0], y: [0, -10, 0] }}
          transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
        />
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative inline-block mb-7 group">
              <div className="absolute inset-0 rounded-full bg-blue-500 blur-xl opacity-70 animate-glow-pulse group-hover:scale-110 transition-transform" />
              <img
                src={profileImg}
                alt={t('images.profile_alt')}
                className="relative w-32 h-32 rounded-full object-cover border-4 border-white/30 shadow-2xl group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-5 gradient-text leading-tight">{t('hero.title')}</h1>
            <p className="text-xl md:text-3xl text-gray-600 dark:text-gray-300 mb-9 leading-relaxed">{t('hero.subtitle')}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <ParticleBurst>
                <Button onClick={() => window.open('/cv.pdf', '_blank')}>
                  📄 {t('hero.download_cv')}
                </Button>
              </ParticleBurst>
              <ScrollLink to="projects" smooth duration={500}>
                <Button variant="outline">🚀 {t('hero.view_projects')}</Button>
              </ScrollLink>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="about" className="section-shell container mx-auto px-6">
        <FadeInUp>
          <h2 className="text-4xl font-bold text-center gradient-text mb-10 leading-tight">{t('about.title')}</h2>
          <div className="glass premium-card-hover overflow-hidden rounded-2xl">
            <div className="grid items-stretch lg:grid-cols-[1.1fr_0.9fr]">
              <div className="p-6 md:p-8 lg:p-10">
                <p className="text-lg leading-8 text-gray-700 dark:text-gray-200">{t('about.description')}</p>
                <p className="mt-5 text-blue-600 dark:text-blue-400 font-semibold leading-7">{t('about.career_goal')}</p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {experience.slice(0, 4).map((exp, idx) => (
                    <div key={idx} className="border-l-2 border-blue-500/70 pl-4 py-1">
                      <h3 className="font-bold leading-tight">{exp.role}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{exp.company} | {exp.period}</p>
                      <p className="text-sm leading-6 text-gray-600 dark:text-gray-300 mt-2">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative min-h-[320px] bg-gray-100 dark:bg-gray-800 lg:min-h-full">
                <img
                  src={secondaryImg}
                  alt={t('images.work_alt')}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/35 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </FadeInUp>
      </section>

      <section id="skills" className="section-shell container mx-auto px-6">
        <FadeInUp>
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-blue-600 dark:text-blue-300">
              {t('skills.eyebrow')}
            </p>
            <h2 className="text-4xl font-bold gradient-text leading-tight">{t('skills.title')}</h2>
            <p className="mt-4 text-base leading-7 text-gray-600 dark:text-gray-300">
              {t('skills.description')}
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {skillCategories.map(category => (
              <SkillCard
                key={category.key}
                title={t(`skills.categories.${category.key}`)}
                skills={t(`skills.items.${category.key}`, { returnObjects: true })}
                icon={category.icon}
                color={category.color}
              />
            ))}
          </div>
        </FadeInUp>
      </section>

      <section id="projects" className="section-shell container mx-auto px-6">
        <FadeInUp>
          <h2 className="text-4xl font-bold text-center gradient-text mb-10 leading-tight">{t('projects.title')}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map(project => (
              <GlassCard key={project.id} className="group overflow-hidden">
                <div className="overflow-hidden rounded-xl mb-5 bg-gray-100 dark:bg-gray-800">
                  <img src={project.image} alt={project.title} className="w-full h-48 object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <h3 className="text-2xl font-bold mb-3 leading-tight text-gray-950 dark:text-white">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-5 leading-6">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech.map(tech => (
                    <span key={tech} className="tech-pill text-xs px-2.5 py-1 rounded-full font-medium">{tech}</span>
                  ))}
                </div>
                <div className="flex gap-4 text-sm font-semibold">
                  <a href={project.github} target="_blank" rel="noreferrer" className="text-blue-600 dark:text-blue-400 hover:text-purple-600 dark:hover:text-purple-300 transition">{t('projects.view_code')}</a>
                  {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="text-purple-600 dark:text-purple-400 hover:text-blue-600 transition">{t('projects.live_demo')}</a>}
                </div>
              </GlassCard>
            ))}
          </div>
        </FadeInUp>
      </section>

      <section id="certifications" className="section-shell container mx-auto px-6">
        <FadeInUp>
          <h2 className="text-4xl font-bold text-center gradient-text mb-10 leading-tight">{t('certifications.title')}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map(cert => (
              <GlassCard key={cert.id} className="text-center">
                <div className="text-4xl mb-3">🏅</div>
                <h3 className="text-xl font-bold leading-tight">{cert.name}</h3>
                <p className="mt-2 text-gray-500 dark:text-gray-400">{cert.platform} • {cert.date}</p>
                <a href={cert.verify_url} className="inline-block mt-4 text-blue-600 dark:text-blue-400 text-sm font-semibold hover:text-purple-600 dark:hover:text-purple-300 transition">{t('certifications.verify')} →</a>
              </GlassCard>
            ))}
          </div>
        </FadeInUp>
      </section>

      <section id="cv" className="section-shell container mx-auto px-6">
        <FadeInUp>
          <h2 className="text-4xl font-bold text-center gradient-text mb-10 leading-tight">{t('cv.title')}</h2>
          <GlassCard className="text-center max-w-2xl mx-auto">
            <p className="mb-7 leading-7 text-gray-600 dark:text-gray-300">{t('cv.summary')}</p>
            <RippleEffect>
              <Button onClick={() => window.open('/cv.pdf', '_blank')}>📄 {t('cv.download')}</Button>
            </RippleEffect>
          </GlassCard>
        </FadeInUp>
      </section>

      <section id="contact" className="section-shell container mx-auto px-6 text-center">
        <FadeInUp>
          <h2 className="text-4xl font-bold gradient-text mb-6 leading-tight">{t('contact.title')}</h2>
          <p className="text-gray-600 dark:text-gray-300">{t('contact.email')}</p>
          <div className="flex justify-center gap-6 mt-6">
            <a href={t('contact.links.github')} className="text-2xl hover:text-blue-400 transition" aria-label={t('footer.github')}>🔗</a>
            <a href={t('contact.links.linkedin')} className="text-2xl hover:text-blue-400 transition" aria-label={t('footer.linkedin')}>💼</a>
            <a href={`mailto:${t('contact.email')}`} className="text-2xl hover:text-blue-400 transition" aria-label={t('footer.email')}>📧</a>
          </div>
        </FadeInUp>
      </section>
    </div>
  );
};

export default Home;
