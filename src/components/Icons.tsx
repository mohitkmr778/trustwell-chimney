type IconProps = {
  className?: string;
};

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export function WrenchIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="M14.7 6.3a4 4 0 1 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2-2 2.6-2.6z" />
    </svg>
  );
}

export function DropletIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="M12 3s6 6.5 6 11a6 6 0 1 1-12 0c0-4.5 6-11 6-11z" />
    </svg>
  );
}

export function ToolboxIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <rect x="3" y="8" width="18" height="12" rx="2" />
      <path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 13h18" />
      <path d="M10 13v2M14 13v2" />
    </svg>
  );
}

export function MoveIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="M12 3v18M3 12h18" />
      <path d="M7 8 3 12l4 4M17 8l4 4-4 4M8 7l4-4 4 4M8 17l4 4 4-4" />
    </svg>
  );
}

export function FanIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <circle cx="12" cy="12" r="1.5" />
      <path d="M12 12c0-3 1.5-7 5-7 2 0 3 1.7 3 3.3C20 11 16 12 12 12z" />
      <path d="M12 12c-3 0-7-1.5-7-5 0-2 1.7-3 3.3-3C11 4 12 8 12 12z" />
      <path d="M12 12c0 3-1.5 7-5 7-2 0-3-1.7-3-3.3C4 13 8 12 12 12z" />
    </svg>
  );
}

export function BadgeIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <circle cx="12" cy="9" r="6" />
      <path d="M9 14.5 7 21l5-3 5 3-2-6.5" />
    </svg>
  );
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="M4 5c0-1 1-2 2-2h2l2 5-2 1.5a10 10 0 0 0 5.5 5.5L15 13l5 2v2c0 1-1 2-2 2A16 16 0 0 1 4 5z" />
    </svg>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 6.5 8 6 8-6" />
    </svg>
  );
}

export function MapPinIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.4" />
    </svg>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.2 2" />
    </svg>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}

export function CheckCircleIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12.5 2.3 2.3L15.5 9.5" />
    </svg>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function XIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function StarIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.5l2.9 6 6.6.7-4.9 4.5 1.3 6.6-5.9-3.3-5.9 3.3 1.3-6.6-4.9-4.5 6.6-.7z" />
    </svg>
  );
}

export function ChevronRightIcon({ className }: IconProps) {
  return (
    <svg className={className} {...base}>
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export function WhatsappIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.04 2.5c-5.26 0-9.53 4.27-9.53 9.53 0 1.68.44 3.3 1.28 4.74L2.5 21.5l4.87-1.27a9.5 9.5 0 0 0 4.67 1.23h.01c5.26 0 9.53-4.27 9.53-9.53 0-2.55-.99-4.94-2.79-6.74A9.47 9.47 0 0 0 12.04 2.5zm0 17.34h-.01a7.9 7.9 0 0 1-4.03-1.1l-.29-.17-2.89.76.77-2.82-.19-.29a7.87 7.87 0 0 1-1.21-4.19c0-4.36 3.55-7.91 7.92-7.91 2.11 0 4.1.82 5.59 2.32a7.86 7.86 0 0 1 2.32 5.6c0 4.36-3.55 7.8-7.98 7.8zm4.34-5.92c-.24-.12-1.41-.7-1.63-.77-.22-.08-.38-.12-.54.12-.16.24-.62.77-.76.93-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.42-1.33-1.66-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.46-.39-.4-.54-.4h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.13 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.41-.58 1.61-1.13.2-.56.2-1.04.14-1.13-.06-.1-.22-.16-.46-.28z" />
    </svg>
  );
}
