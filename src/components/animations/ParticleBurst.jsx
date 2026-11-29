import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const ParticleBurst = ({ children }) => {
  const [particles, setParticles] = useState([]);
  const burst = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const newParticles = Array.from({ length: 8 }).map((_, i) => ({
      id: Date.now() + i,
      x: x + (Math.random() - 0.5) * 30,
      y: y + (Math.random() - 0.5) * 30,
      angle: Math.random() * Math.PI * 2,
      dx: (Math.random() - 0.5) * 50,
    }));
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 500);
  };
  return (
    <div className="relative inline-block" onClick={burst}>
      {children}
      <AnimatePresence>
        {particles.map(p => (
          <motion.div
            key={p.id}
            initial={{ x: p.x, y: p.y, opacity: 1, scale: 1 }}
            animate={{ x: p.x + p.dx, y: p.y - 30, opacity: 0, scale: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute w-1 h-1 bg-blue-400 rounded-full pointer-events-none"
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
export default ParticleBurst;
