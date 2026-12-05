import React from 'react';

interface IconProps {
  className?: string;
}

export const RainCloudGraphic: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M14 29h21a8 8 0 0 0 1.4-15.88A11 11 0 0 0 15.2 11.4 7.5 7.5 0 0 0 14 29Z"
      fill="#64748B"
    />
    <path
      d="M16 34l-2 6M24 34l-2 6M32 34l-2 6"
      stroke="#0284C7"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

export const HotWindGraphic: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="19" cy="18" r="8" fill="#F59E0B" />
    <path
      d="M19 5v3M19 28v3M6 18h3M29 18h3M9.8 8.8l2.1 2.1M26.1 25.1l2.1 2.1M28.2 8.8l-2.1 2.1"
      stroke="#D97706"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M15 34h19a4 4 0 1 0-3.5-5.9M12 40h24a3.5 3.5 0 1 1-3.1 5"
      stroke="#0EA5E9"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
  </svg>
);

export const DrySunGraphic: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="24" cy="16" r="8" fill="#F59E0B" />
    <path
      d="M24 4v3M12 16H9M39 16h-3M15.5 7.5l2.1 2.1M32.5 7.5l-2.1 2.1"
      stroke="#D97706"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M6 34h36v8H6v-8Z"
      fill="#B45309"
      rx="2"
    />
    <path
      d="M14 34l4 4-3 4M26 34l-3 5 4 3M35 34l-2 4 3 4"
      stroke="#FEF3C7"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ClearSkyGraphic: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <circle cx="20" cy="19" r="9" fill="#FBBF24" />
    <path
      d="M20 5v3M20 30v3M6 19h3M31 19h3M10.1 9.1l2.1 2.1M27.8 26.8l2.1 2.1M29.9 9.1l-2.1 2.1M12.2 26.8l-2.1 2.1"
      stroke="#D97706"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <path
      d="M19 36h17a5.5 5.5 0 0 0 1-10.9A7.5 7.5 0 0 0 22.4 24 5.5 5.5 0 0 0 19 36Z"
      fill="#E2E8F0"
      stroke="#94A3B8"
      strokeWidth="1.5"
    />
  </svg>
);

export const WaterDropGraphic: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M24 6C24 6 11 20.5 11 29.5a13 13 0 0 0 26 0C37 20.5 24 6 24 6Z"
      fill="#0284C7"
    />
    <path
      d="M18.5 28.5a5.5 5.5 0 0 0 5.5 5.5"
      stroke="#BAE6FD"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

export const DripIrrigationGraphic: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <rect x="4" y="10" width="40" height="5" rx="2.5" fill="#1C1917" />
    <rect x="13" y="15" width="4" height="4" fill="#44403C" />
    <rect x="31" y="15" width="4" height="4" fill="#44403C" />
    <path d="M15 21c0 0-3 4-3 6a3 3 0 0 0 6 0c0-2-3-6-3-6Z" fill="#0284C7" />
    <path d="M33 21c0 0-3 4-3 6a3 3 0 0 0 6 0c0-2-3-6-3-6Z" fill="#0284C7" />
    <path d="M24 38V26" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M24 30c-4-4-8-2-8 1 3 1 6 1 8-1Z" fill="#16A34A" />
    <path d="M24 28c4-4 8-2 8 1-3 1-6 1-8-1Z" fill="#22C55E" />
    <rect x="6" y="38" width="36" height="5" rx="2" fill="#5C4033" />
  </svg>
);

export const FloodWaterGraphic: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path
      d="M6 22c3-3 6-3 9 0s6 3 9 0 6-3 9 0 6 3 9 0v14H6V22Z"
      fill="#0EA5E9"
    />
    <path
      d="M6 30c3-2.5 6-2.5 9 0s6 2.5 9 0 6-2.5 9 0 6 2.5 9 0"
      stroke="#E0F2FE"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <rect x="6" y="36" width="36" height="6" rx="2" fill="#78350F" />
  </svg>
);

export const SprinklerGraphic: React.FC<IconProps> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M24 38V20" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
    <rect x="19" y="17" width="10" height="4" rx="1.5" fill="#1E293B" />
    <path
      d="M19 18C13 13 9 16 7 22M29 18C35 13 39 16 41 22M24 16V9"
      stroke="#0284C7"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeDasharray="2 3"
    />
    <rect x="8" y="38" width="32" height="5" rx="2" fill="#15803D" />
  </svg>
);

export const SeedSowGraphic: React.FC<IconProps> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M24 10c0 0-6 6-6 10a6 6 0 0 0 12 0c0-4-6-10-6-10Z" fill="#D97706" />
    <path d="M8 34c4-4 10-6 16-6s12 2 16 6v6H8v-6Z" fill="#5C4033" />
  </svg>
);

export const SproutGraphic: React.FC<IconProps> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M24 38V18" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
    <path d="M24 24c-6-6-13-3-13 2 5 2 10 1 13-2Z" fill="#16A34A" />
    <path d="M24 20c6-6 13-3 13 2-5 2-10 1-13-2Z" fill="#22C55E" />
    <rect x="10" y="38" width="28" height="4" rx="2" fill="#5C4033" />
  </svg>
);

export const FlowerPodGraphic: React.FC<IconProps> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M24 40V22" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
    <circle cx="24" cy="17" r="4" fill="#F59E0B" />
    <circle cx="24" cy="10" r="4" fill="#FDE047" />
    <circle cx="17" cy="17" r="4" fill="#FDE047" />
    <circle cx="31" cy="17" r="4" fill="#FDE047" />
    <circle cx="24" cy="17" r="3.5" fill="#B45309" />
    <path d="M24 31c5-2 9-6 10-10-4 0-8 4-10 10Z" fill="#16A34A" />
  </svg>
);

export const HarvestGraphic: React.FC<IconProps> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <path d="M12 24h24l-3 16H15l-3-16Z" fill="#B45309" />
    <path d="M10 24h28" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
    <circle cx="19" cy="18" r="4.5" fill="#FBBF24" />
    <circle cx="29" cy="18" r="4.5" fill="#F59E0B" />
    <circle cx="24" cy="14" r="5" fill="#16A34A" />
  </svg>
);

export const SoilConditionGraphic: React.FC<{
  type: 'cracked_dry' | 'moist_crumbly' | 'waterlogged' | 'loose_powdery';
  className?: string;
}> = ({ type, className = 'w-8 h-8' }) => {
  if (type === 'cracked_dry') {
    return (
      <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
        <rect x="4" y="8" width="32" height="24" rx="4" fill="#92400E" />
        <path
          d="M12 8l4 10-4 14M26 8l-3 12 5 12M16 18h7"
          stroke="#FEF3C7"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (type === 'moist_crumbly') {
    return (
      <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
        <rect x="4" y="14" width="32" height="18" rx="4" fill="#3E2723" />
        <path d="M14 7c0 0-3 4-3 6a3 3 0 0 0 6 0c0-2-3-6-3-6Z" fill="#0284C7" />
        <path d="M26 7c0 0-3 4-3 6a3 3 0 0 0 6 0c0-2-3-6-3-6Z" fill="#0284C7" />
        <circle cx="13" cy="24" r="2" fill="#795548" />
        <circle cx="22" cy="22" r="2.5" fill="#795548" />
        <circle cx="29" cy="26" r="2" fill="#795548" />
      </svg>
    );
  }
  if (type === 'waterlogged') {
    return (
      <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
        <rect x="4" y="18" width="32" height="14" rx="3" fill="#4E342E" />
        <path d="M6 16c4-3 8-3 12 0s8 3 12 0 4-1 6 0v5H4v-5h2Z" fill="#0284C7" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M6 30c5-10 23-10 28 0H6Z" fill="#C2A882" />
      <circle cx="14" cy="14" r="2" fill="#A68964" />
      <circle cx="22" cy="11" r="1.5" fill="#A68964" />
      <circle cx="28" cy="16" r="2" fill="#A68964" />
    </svg>
  );
};
