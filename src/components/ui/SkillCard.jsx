import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useState, useEffect, useRef } from 'react';

const levelKey = level => {
  if (level >= 85) return 'expert';
  if (level >= 75) return 'advanced';
  return 'intermediate';
};

const accentFromColor = color => {
  if (color?.includes('green')) return 'emerald';
  if (color?.includes('yellow')) return 'amber';
  if (color?.includes('purple')) return 'slate';
  return 'blue';
};

const iconFromTitle = title => {
  const normalized = title.toLowerCase();
  if (normalized.includes('backend')) return 'BE';
  if (normalized.includes('base') || normalized.includes('data')) return 'DB';
  if (normalized.includes('devops') || normalized.includes('tool') || normalized.includes('outil')) return 'Ops';
  return 'FE';
};

const SkillCard = ({ title, skills, icon, accent, color }) => {
  const { t } = useTranslation();
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef();
  const resolvedAccent = accent || accentFromColor(color);
  const resolvedIcon = /^[A-Za-z]+$/.test(icon || '') ? icon : iconFromTitle(title);
  const accentStyles = {
    blue: {
      icon: 'bg-blue-50 text-blue-700 ring-blue-100 dark:bg-blue-500/10 dark:text-blue-200 dark:ring-blue-400/20',
      bar: 'from-blue-500 to-cyan-400',
      chip: 'bg-blue-50 text-blue-700 ring-blue-100 dark:bg-blue-500/10 dark:text-blue-200 dark:ring-blue-400/20',
    },
    emerald: {
      icon: 'bg-emerald-50 text-emerald-700 ring-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-400/20',
      bar: 'from-emerald-500 to-teal-400',
      chip: 'bg-emerald-50 text-emerald-700 ring-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-200 dark:ring-emerald-400/20',
    },
    amber: {
      icon: 'bg-amber-50 text-amber-700 ring-amber-100 dark:bg-amber-500/10 dark:text-amber-200 dark:ring-amber-400/20',
      bar: 'from-amber-500 to-orange-400',
      chip: 'bg-amber-50 text-amber-700 ring-amber-100 dark:bg-amber-500/10 dark:text-amber-200 dark:ring-amber-400/20',
    },
    slate: {
      icon: 'bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-400/10 dark:text-slate-200 dark:ring-slate-300/20',
      bar: 'from-slate-600 to-indigo-400',
      chip: 'bg-slate-100 text-slate-700 ring-slate-200 dark:bg-slate-400/10 dark:text-slate-200 dark:ring-slate-300/20',
    },
  };
  const styles = accentStyles[resolvedAccent] || accentStyles.blue;

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4 }}
      className="glass premium-card-hover rounded-2xl p-5 md:p-6"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-sm font-bold tracking-wide ring-1 ${styles.icon}`}>
            {resolvedIcon}
          </div>
          <div>
            <h3 className="text-lg font-semibold leading-tight text-gray-950 dark:text-white">{title}</h3>
            <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-gray-400 dark:text-gray-500">
              {t('skills.core_stack')}
            </p>
          </div>
        </div>
        <span className="text-xs font-semibold text-gray-400 dark:text-gray-500">
          {t('skills.skill_count', { count: skills.length })}
        </span>
      </div>

      <div className="space-y-5">
        {skills.map((skill, idx) => (
          <div key={skill.name} className="group">
            <div className="mb-2 flex items-center justify-between gap-3">
              <span className="min-w-0 truncate text-sm font-semibold text-gray-800 dark:text-gray-100">{skill.name}</span>
              <span className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ring-1 ${styles.chip}`}>
                {t(`skills.levels.${levelKey(skill.level)}`)}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-gray-200/80 shadow-inner dark:bg-white/10">
              <motion.div
                className={`h-full rounded-full bg-gradient-to-r ${styles.bar}`}
                initial={{ width: 0 }}
                animate={{ width: isVisible ? `${skill.level}%` : 0 }}
                transition={{ duration: 1, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default SkillCard;
