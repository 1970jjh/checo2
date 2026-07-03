import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  vx: number;
  vy: number;
  life: number;
}

export default function InteractiveRadiation() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    let animationFrameId: number;
    let currentParticles: Particle[] = [];
    let particleId = 0;
    
    // Use bright neon green/cyan colors for the radiation effect
    const colors = ['#39FF14', '#00FFCC', '#CCFF00'];

    const handleMouseMove = (e: MouseEvent) => {
      // Create a few new particles at the mouse position
      const newParticles = Array.from({ length: 2 }).map(() => {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2 + 0.5;
        return {
          id: particleId++,
          x: e.clientX,
          y: e.clientY,
          size: Math.random() * 6 + 2,
          color: colors[Math.floor(Math.random() * colors.length)],
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1.0,
        };
      });
      
      currentParticles = [...currentParticles, ...newParticles];
    };

    window.addEventListener('mousemove', handleMouseMove);

    const updateParticles = () => {
      currentParticles = currentParticles
        .map(p => ({
          ...p,
          x: p.x + p.vx,
          y: p.y - p.vy - 1, // Move up slightly like glowing vapor
          life: p.life - 0.02,
        }))
        .filter(p => p.life > 0);

      setParticles([...currentParticles]);
      animationFrameId = requestAnimationFrame(updateParticles);
    };

    animationFrameId = requestAnimationFrame(updateParticles);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {particles.map(p => (
        <div
          key={p.id}
          className="absolute rounded-full mix-blend-screen"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            opacity: p.life,
            transform: `translate(-50%, -50%) scale(${p.life})`,
            boxShadow: `0 0 ${p.size * 2}px ${p.size}px ${p.color}`,
          }}
        />
      ))}
    </div>
  );
}
