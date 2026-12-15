import type { SkillItem } from '../data/portfolioData';

export function SkillIcon({
  iconKey,
  className = 'w-7 h-7',
}: {
  iconKey: SkillItem['iconKey'];
  className?: string;
}) {
  switch (iconKey) {
    case 'c':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 3L27.5 9.6V22.4L16 29L4.5 22.4V9.6L16 3Z"
            fill="#1D4ED8"
            fillOpacity="0.28"
            stroke="#60A5FA"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M16 16L27.5 9.6V22.4L16 29V16Z"
            fill="#00599C"
            fillOpacity="0.32"
          />
          <path
            d="M20.4 12.1C19.3 10.8 17.8 10.1 16 10.1C12.7 10.1 10.2 12.7 10.2 16C10.2 19.3 12.7 21.9 16 21.9C17.8 21.9 19.3 21.1 20.4 19.8"
            stroke="#E0F2FE"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'python':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M15.8 4C11.3 4 11.7 6 11.7 6L11.7 8.4H16.1V9.3H9.2C9.2 9.3 6 8.9 6 13.7C6 18.5 8.7 18.3 8.7 18.3H10.5V15.9C10.5 15.9 10.4 13.2 13.2 13.2H18.1C18.1 13.2 20.8 13.2 20.8 10.6V6.5C20.8 6.5 21.2 4 15.8 4ZM13.4 5.6C13.9 5.6 14.3 6 14.3 6.5C14.3 7 13.9 7.4 13.4 7.4C12.9 7.4 12.5 7 12.5 6.5C12.5 6 12.9 5.6 13.4 5.6Z"
            fill="#38BDF8"
          />
          <path
            d="M16.2 28C20.7 28 20.3 26 20.3 26L20.3 23.6H15.9V22.7H22.8C22.8 22.7 26 23.1 26 18.3C26 13.5 23.3 13.7 23.3 13.7H21.5V16.1C21.5 16.1 21.6 18.8 18.8 18.8H13.9C13.9 18.8 11.2 18.8 11.2 21.4V25.5C11.2 25.5 10.8 28 16.2 28ZM18.6 26.4C18.1 26.4 17.7 26 17.7 25.5C17.7 25 18.1 24.6 18.6 24.6C19.1 24.6 19.5 25 19.5 25.5C19.5 26 19.1 26.4 18.6 26.4Z"
            fill="#F59E0B"
          />
        </svg>
      );

    case 'java':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M13 21.5C11 22.2 14.4 23.1 17.8 22.9C21.2 22.7 22.8 21.8 20.8 21.2"
            stroke="#F97316"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M11.6 18.5C9.3 19.4 13.5 20.5 18.4 20.2C22.5 19.9 23.7 18.8 21.6 18.2"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M10.5 24.5C12.8 25.6 19.4 25.8 22.5 24.2"
            stroke="#EF4444"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M16.5 6C18.2 8.2 14.2 10 15.6 12.6C16.3 13.9 18 14.4 17.2 16"
            stroke="#F97316"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M19.8 8.4C20.9 10.1 18.4 11.4 19.4 13.6"
            stroke="#FB923C"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M22.2 14.5C24.2 14.5 25.2 15.8 24.4 17.4C23.7 18.8 22 19.1 21 19"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="24"
            height="24"
            rx="4"
            fill="#FACC15"
            fillOpacity="0.16"
            stroke="#FACC15"
            strokeWidth="1.5"
          />
          <path
            d="M14.5 15.5V21.5C14.5 22.9 13.7 23.8 12.2 23.8C11.2 23.8 10.5 23.3 10.1 22.6"
            stroke="#FDE047"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M22.2 16.5C21.8 15.8 21 15.4 20 15.4C18.6 15.4 17.7 16.2 17.7 17.3C17.7 18.4 18.5 18.9 20.1 19.5C21.7 20.1 22.5 20.7 22.5 22C22.5 23.3 21.4 24 19.9 24C18.6 24 17.5 23.4 17 22.5"
            stroke="#FDE047"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'html':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M6 5H26L24.2 24.5L16 27L7.8 24.5L6 5Z"
            fill="#F97316"
            fillOpacity="0.18"
            stroke="#FB923C"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M21.2 10.5H11.2L11.7 15.2H20.5L19.9 20.8L16 22L12.1 20.8L11.9 18.4"
            stroke="#FDBA74"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'css':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M6 5H26L24.2 24.5L16 27L7.8 24.5L6 5Z"
            fill="#0284C7"
            fillOpacity="0.18"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M11 10.5H21L16 14.8H20.4L19.8 20.8L16 22L12.2 20.8L12 18.5"
            stroke="#7DD3FC"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'mysql':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <ellipse cx="16" cy="9" rx="9" ry="3.5" stroke="#38BDF8" strokeWidth="1.7" fill="#38BDF8" fillOpacity="0.15" />
          <path d="M7 9V16C7 17.9 11 19.5 16 19.5C21 19.5 25 17.9 25 16V9" stroke="#38BDF8" strokeWidth="1.7" />
          <path d="M7 16V23C7 24.9 11 26.5 16 26.5C21 26.5 25 24.9 25 23V16" stroke="#F59E0B" strokeWidth="1.7" />
        </svg>
      );

    case 'firebase':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M8.5 23.2L11.4 6.2C11.6 5.3 12.8 5.2 13.2 6L16.4 12.2L20.4 8.5C21.1 7.9 22.1 8.3 22.3 9.2L24.5 23.2L16.5 27.6L8.5 23.2Z"
            fill="#F59E0B"
            fillOpacity="0.2"
            stroke="#FBBF24"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M8.5 23.2L20.5 12" stroke="#F97316" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 4.5C9.6 4.5 4.5 9.6 4.5 16C4.5 21.1 7.8 25.4 12.4 26.9C13 27 13.2 26.7 13.2 26.4C13.2 26.1 13.2 25.3 13.2 24.3C10 25 9.3 22.8 9.3 22.8C8.8 21.5 8 21.1 8 21.1C7 20.4 8.1 20.4 8.1 20.4C9.2 20.5 9.8 21.6 9.8 21.6C10.8 23.3 12.5 22.8 13.2 22.5C13.3 21.8 13.6 21.3 13.9 21C11.3 20.7 8.6 19.7 8.6 15.3C8.6 14 9.1 13 9.8 12.2C9.7 11.9 9.3 10.7 9.9 9.1C9.9 9.1 10.9 8.8 13.2 10.3C14.1 10 15.1 9.9 16 9.9C16.9 9.9 17.9 10 18.8 10.3C21.1 8.8 22.1 9.1 22.1 9.1C22.7 10.7 22.3 11.9 22.2 12.2C22.9 13 23.4 14 23.4 15.3C23.4 19.7 20.7 20.7 18.1 21C18.5 21.4 18.8 22.1 18.8 23.1C18.8 24.6 18.8 25.9 18.8 26.4C18.8 26.7 19 27 19.6 26.9C24.2 25.4 27.5 21.1 27.5 16C27.5 9.6 22.4 4.5 16 4.5Z"
            fill="#E2E8F0"
          />
        </svg>
      );

    case 'ai':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="5" stroke="#EF4444" strokeWidth="1.7" fill="#EF4444" fillOpacity="0.16" />
          <circle cx="16" cy="5.5" r="2" fill="#F97316" />
          <circle cx="25.5" cy="11" r="2" fill="#38BDF8" />
          <circle cx="25.5" cy="21" r="2" fill="#F97316" />
          <circle cx="16" cy="26.5" r="2" fill="#EF4444" />
          <circle cx="6.5" cy="21" r="2" fill="#38BDF8" />
          <circle cx="6.5" cy="11" r="2" fill="#F97316" />
          <path d="M16 7.5V11M23.8 12L20.5 13.8M23.8 20L20.5 18.2M16 24.5V21M8.2 20L11.5 18.2M8.2 12L11.5 13.8" stroke="#94A3B8" strokeWidth="1.4" />
        </svg>
      );

    case 'ml':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="7" cy="9" r="2.3" stroke="#38BDF8" strokeWidth="1.6" />
          <circle cx="7" cy="16" r="2.3" stroke="#38BDF8" strokeWidth="1.6" />
          <circle cx="7" cy="23" r="2.3" stroke="#38BDF8" strokeWidth="1.6" />
          <circle cx="16" cy="12" r="2.3" stroke="#F97316" strokeWidth="1.6" />
          <circle cx="16" cy="20" r="2.3" stroke="#F97316" strokeWidth="1.6" />
          <circle cx="25" cy="16" r="2.5" stroke="#EF4444" strokeWidth="1.8" fill="#EF4444" fillOpacity="0.2" />
          <path d="M9.3 9.5L13.7 11.5M9.3 16L13.7 12.5M9.3 16L13.7 19.5M9.3 22.5L13.7 20.5M18.3 12.5L22.5 15.3M18.3 19.5L22.5 16.7" stroke="#64748B" strokeWidth="1.3" />
        </svg>
      );

    case 'data':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path d="M5 25H27" stroke="#475569" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="7" y="16" width="4" height="7" rx="1" fill="#38BDF8" fillOpacity="0.8" />
          <rect x="14" y="11" width="4" height="12" rx="1" fill="#F97316" fillOpacity="0.85" />
          <rect x="21" y="7" width="4" height="16" rx="1" fill="#EF4444" fillOpacity="0.9" />
          <path d="M7 12L15 8L23 5" stroke="#E2E8F0" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'software':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="4.5" y="6" width="23" height="20" rx="3" stroke="#94A3B8" strokeWidth="1.6" fill="#0F172A" fillOpacity="0.5" />
          <path d="M11.5 13L8.5 16L11.5 19" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M20.5 13L23.5 16L20.5 19" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M17.5 11.5L14.5 20.5" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}
