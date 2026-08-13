import React from 'react';
import logoImg from '../assets/images/2-47pm-studio.png';

interface StudioLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const StudioLogo: React.FC<StudioLogoProps> = ({
  className = '',
  size = 'md',
}) => {
  const heightClasses = {
    sm: 'h-12 md:h-16',
    md: 'h-18 md:h-24',
    lg: 'h-24 md:h-32',
  };

  return (
    <div className={`inline-flex items-center justify-center select-none ${heightClasses[size]} ${className}`}>
      <img
        src={logoImg}
        alt="2:47PM STUDIO"
        className="h-full w-auto object-contain"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

