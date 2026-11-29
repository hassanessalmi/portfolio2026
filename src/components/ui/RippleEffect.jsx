import { useState } from 'react';

const RippleEffect = ({ children }) => {
  const [ripples, setRipples] = useState([]);
  const addRipple = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples([...ripples, { id, x, y }]);
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 600);
  };
  return (
    <div className="relative overflow-hidden" onClick={addRipple}>
      {children}
      {ripples.map(ripple => (
        <span key={ripple.id} className="absolute rounded-full bg-white/30 animate-ripple" style={{ left: ripple.x, top: ripple.y, width: 10, height: 10, transform: 'translate(-50%,-50%)' }} />
      ))}
    </div>
  );
};
export default RippleEffect;