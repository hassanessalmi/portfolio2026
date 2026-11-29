import GlassCard from './ui/GlassCard';

const Timeline = ({ items }) => {
  return (
    <div className="relative">
      <div className="absolute left-3 md:left-1/2 transform md:-translate-x-1/2 h-full w-px bg-gradient-to-b from-blue-500 via-blue-400 to-purple-500"></div>
      {items.map((item, idx) => (
        <div key={idx} className={`relative flex flex-col md:flex-row gap-6 md:gap-10 mb-10 md:mb-12 pl-10 md:pl-0 ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
          <div className={`flex-1 ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
            <GlassCard>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-2">{item.period}</p>
              <h3 className="text-xl font-bold leading-tight text-gray-950 dark:text-white">{item.role}</h3>
              <p className="mt-1 text-blue-600 dark:text-blue-400 font-semibold">{item.company}</p>
              <p className="mt-3 text-sm leading-6 text-gray-600 dark:text-gray-300">{item.description}</p>
            </GlassCard>
          </div>
          <div className="absolute left-3 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-white dark:ring-gray-900 shadow-lg shadow-blue-500/30"></div>
          <div className="hidden md:block flex-1"></div>
        </div>
      ))}
    </div>
  );
};
export default Timeline;
