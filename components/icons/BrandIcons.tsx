// Ícones de linha fina desenhados à mão para combinar com o traço da logo
// (mesmo peso de linha, sem preenchimento, cantos suaves).

type IconProps = { className?: string };

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function PhoneIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <rect x="14" y="6" width="20" height="36" rx="3.5" />
      <line x1="20" y1="11" x2="28" y2="11" />
      <circle cx="24" cy="36.5" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function WatchIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <path d="M17 10h14l-1.6 7h-10.8z" />
      <path d="M17 38h14l-1.6-7h-10.8z" />
      <circle cx="24" cy="24" r="7.5" />
      <line x1="24" y1="21" x2="24" y2="24" />
      <line x1="24" y1="24" x2="26.2" y2="25.4" />
    </svg>
  );
}

export function EarbudsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <path d="M16 17v9a4 4 0 0 0 8 0v-3" />
      <rect x="14.5" y="11" width="7" height="9" rx="3.2" />
      <path d="M32 17v9a4 4 0 0 1-8 0v-3" />
      <rect x="26.5" y="11" width="7" height="9" rx="3.2" />
    </svg>
  );
}

export function TabletIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <rect x="10" y="7" width="28" height="34" rx="3.5" />
      <line x1="20" y1="36" x2="28" y2="36" />
    </svg>
  );
}

export function ScreenIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <rect x="13" y="6" width="22" height="36" rx="3.5" />
      <line x1="6" y1="10" x2="13" y2="14" />
      <line x1="6" y1="10" x2="6" y2="20" />
      <line x1="6" y1="20" x2="13" y2="24" />
    </svg>
  );
}

export function BatteryIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <rect x="6" y="16" width="30" height="16" rx="2.5" />
      <line x1="40" y1="21" x2="40" y2="27" />
      <path d="M19 19l-4 6h5l-4 6" />
    </svg>
  );
}

export function PortIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <rect x="9" y="20" width="30" height="8" rx="2.5" />
      <line x1="16" y1="24" x2="16" y2="24" />
      <path d="M22 6v9" />
      <path d="M22 6h6l-3 5z" />
    </svg>
  );
}

export function SoftwareIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <circle cx="24" cy="24" r="14" />
      <path d="M24 14v6l4 3" />
    </svg>
  );
}

export function DiagnosticIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <circle cx="20" cy="20" r="11" />
      <line x1="28" y1="28" x2="38" y2="38" />
      <path d="M14 20h4l2-4 3 8 2-4h3" />
    </svg>
  );
}

export function RecoveryIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <path d="M34 16a13 13 0 1 0 2.6 13" />
      <path d="M37 9v8h-8" />
    </svg>
  );
}

export function categoriaIcon(icon: 'phone' | 'watch' | 'earbuds' | 'tablet') {
  switch (icon) {
    case 'phone':
      return PhoneIcon;
    case 'watch':
      return WatchIcon;
    case 'earbuds':
      return EarbudsIcon;
    case 'tablet':
      return TabletIcon;
  }
}

export function servicoIcon(
  icon: 'screen' | 'battery' | 'port' | 'software' | 'diagnostic' | 'recovery'
) {
  switch (icon) {
    case 'screen':
      return ScreenIcon;
    case 'battery':
      return BatteryIcon;
    case 'port':
      return PortIcon;
    case 'software':
      return SoftwareIcon;
    case 'diagnostic':
      return DiagnosticIcon;
    case 'recovery':
      return RecoveryIcon;
  }
}
