
import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  style?: React.CSSProperties;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = "", glowColor = "cyan", style }) => {
  return (
    // Added style prop support for custom inline styles like borderTopColor
    <div 
      className={`glass rounded-2xl p-6 transition-all duration-300 hover:border-cyan-500/50 hover:shadow-[0_0_20px_rgba(0,255,255,0.1)] ${className}`}
      style={style}
    >
      {children}
    </div>
  );
};

export default GlassCard;
