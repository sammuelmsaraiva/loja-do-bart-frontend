type Props = { cracked?: boolean };

export default function PhoneIllustration({ cracked }: Props) {
  return (
    <svg viewBox="0 0 200 200" className="h-2/3 w-2/3" fill="none">
      <rect
        x="65"
        y="20"
        width="70"
        height="160"
        rx="12"
        stroke={cracked ? '#8A6F2E' : '#D9A636'}
        strokeWidth="2"
      />
      <line x1="86" y1="30" x2="114" y2="30" stroke={cracked ? '#8A6F2E' : '#D9A636'} strokeWidth="2" />
      <circle cx="100" cy="168" r="2" fill={cracked ? '#8A6F2E' : '#D9A636'} />

      {cracked ? (
        <g stroke="#5C5C60" strokeWidth="1.3">
          <path d="M100 60 L78 92 L92 100 L70 130 L100 140 L96 165" />
          <path d="M100 60 L122 85 L108 96 L130 118 L104 132" />
          <path d="M70 130 L60 150" />
          <path d="M130 118 L142 140" />
        </g>
      ) : (
        <g>
          <rect x="73" y="38" width="54" height="120" rx="2" stroke="#D9A636" strokeWidth="1" opacity="0.5" />
          <path d="M80 50 L96 50" stroke="#F0C868" strokeWidth="1.5" opacity="0.7" />
          <path d="M80 60 L110 60" stroke="#F0C868" strokeWidth="1.5" opacity="0.4" />
        </g>
      )}
    </svg>
  );
}
