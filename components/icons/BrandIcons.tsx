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

// Par de fones no estilo "bolinha + haste" (tipo AirPods).
export function EarbudsIcon({ className }: IconProps) {
  const bud = 'M20 20.4V33a1.8 1.8 0 0 0 3.6 0V16.5A5.8 5.8 0 1 0 20 20.4Z';
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <g transform="translate(-4 0)">
        <path d={bud} />
        <circle cx="16.4" cy="14.6" r="1.1" fill="currentColor" stroke="none" />
      </g>
      <g transform="matrix(-1 0 0 1 52 0)">
        <path d={bud} />
        <circle cx="16.4" cy="14.6" r="1.1" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

export function UserIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <circle cx="24" cy="17" r="7" />
      <path d="M11 39c1.6-7 6.6-11 13-11s11.4 4 13 11" />
    </svg>
  );
}

// Capinha: traseira do celular com o recorte da câmera.
export function CaseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <rect x="13" y="5" width="22" height="38" rx="5" />
      <rect x="16.5" y="8.5" width="9" height="9" rx="2.5" />
      <circle cx="19.5" cy="11.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="22.5" cy="14.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

// Película: tela com reflexo do vidro.
export function ScreenProtectorIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <rect x="13" y="5" width="22" height="38" rx="4" />
      <path d="M18 22l9-9" />
      <path d="M18 29l14-14" />
      <path d="M24 30l8-8" />
    </svg>
  );
}

// Acessórios: carregador de tomada com cabo.
export function ChargerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} {...base}>
      <path d="M19 6v6" />
      <path d="M29 6v6" />
      <rect x="14" y="12" width="20" height="16" rx="4" />
      <path d="M24 28v5a6 6 0 0 0 6 6h6" />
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
