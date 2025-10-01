import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  return (
    <div className={`${sizeClasses[size]} ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#3B82F6' }} />
            <stop offset="50%" style={{ stopColor: '#8B5CF6' }} />
            <stop offset="100%" style={{ stopColor: '#06B6D4' }} />
          </linearGradient>
          <linearGradient id="nodeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#F59E0B' }} />
            <stop offset="100%" style={{ stopColor: '#EF4444' }} />
          </linearGradient>
        </defs>

        {/* Background circle */}
        <circle
          cx="20"
          cy="20"
          r="19"
          fill="url(#logoGradient)"
          stroke="white"
          strokeWidth="1"
          opacity="0.9"
        />

        {/* Magnifying glass handle */}
        <path
          d="M28 28L34 34"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Magnifying glass circle */}
        <circle
          cx="22"
          cy="22"
          r="8"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
        />

        {/* Data nodes inside magnifying glass */}
        <circle cx="19" cy="19" r="1.5" fill="url(#nodeGradient)" />
        <circle cx="25" cy="19" r="1.5" fill="url(#nodeGradient)" />
        <circle cx="22" cy="25" r="1.5" fill="url(#nodeGradient)" />

        {/* Connection lines between nodes */}
        <path
          d="M19 19L25 19M22 19V25M19 19L22 25M25 19L22 25"
          stroke="white"
          strokeWidth="1"
          opacity="0.8"
        />

        {/* Web scraping symbol - small circuit pattern */}
        <g opacity="0.7">
          <path
            d="M8 12L12 12M8 16L12 16M8 20L12 20"
            stroke="white"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <circle cx="6" cy="12" r="1" fill="white" />
          <circle cx="6" cy="16" r="1" fill="white" />
          <circle cx="6" cy="20" r="1" fill="white" />
        </g>

        {/* Data flow arrows */}
        <g opacity="0.6">
          <path
            d="M14 8L16 6L14 4"
            stroke="white"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d="M32 8L30 6L32 4"
            stroke="white"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </g>
      </svg>
    </div>
  );
};