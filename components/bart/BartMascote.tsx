// Bart, o mascote da loja: personagem próprio (boné dourado "LB", camiseta da loja).
// Desenhado em SVG para ficar nítido em qualquer tamanho e usar as cores do site.

const PELE = '#C98D63';
const PELE_SOMBRA = '#A8714C';
const CABELO = '#2A1D16';
const OURO = '#D9A636';
const OURO_ESCURO = '#A67C22';
const CAMISA = '#1A1A1D';
const CALCA = '#34496E';
const TENIS = '#F4F1E8';

// Cabeça com boné; (cx, cy) é o centro do rosto. olhar desloca as pupilas.
function Cabeca({ cx, cy, olhar = -1, travesso = false }: { cx: number; cy: number; olhar?: number; travesso?: boolean }) {
  return (
    <g>
      {/* orelhas */}
      <circle cx={cx - 17} cy={cy + 2} r={4.2} fill={PELE_SOMBRA} />
      <circle cx={cx + 17} cy={cy + 2} r={4.2} fill={PELE_SOMBRA} />
      {/* rosto */}
      <circle cx={cx} cy={cy} r={17} fill={PELE} />
      {/* cabelo saindo do boné */}
      <path
        d={`M${cx - 17} ${cy - 2} Q${cx - 18} ${cy - 10} ${cx - 13} ${cy - 13} L${cx - 13} ${cy - 3} Z`}
        fill={CABELO}
      />
      <path
        d={`M${cx + 17} ${cy - 2} Q${cx + 18} ${cy - 10} ${cx + 13} ${cy - 13} L${cx + 13} ${cy - 3} Z`}
        fill={CABELO}
      />
      {/* boné */}
      <path
        d={`M${cx - 18} ${cy - 6} Q${cx - 18} ${cy - 25} ${cx} ${cy - 25} Q${cx + 18} ${cy - 25} ${cx + 18} ${cy - 6} Z`}
        fill={OURO}
      />
      <circle cx={cx} cy={cy - 25} r={2} fill={OURO_ESCURO} />
      <path
        d={`M${cx - 21} ${cy - 6} Q${cx} ${cy - 12} ${cx + 21} ${cy - 6} Q${cx} ${cy - 1} ${cx - 21} ${cy - 6} Z`}
        fill={OURO_ESCURO}
      />
      <text
        x={cx}
        y={cy - 11.5}
        textAnchor="middle"
        fontSize="8.5"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
        fill={CAMISA}
      >
        LB
      </text>
      {travesso ? (
        <>
          {/* sobrancelha erguida + piscadinha */}
          <path d={`M${cx - 11} ${cy - 2.5} q3.5 -3 7 -0.5`} stroke={CABELO} strokeWidth={1.7} fill="none" strokeLinecap="round" />
          <path d={`M${cx + 3.5} ${cy + 0.5} q3.5 1 7 -1`} stroke={CABELO} strokeWidth={1.7} fill="none" strokeLinecap="round" />
          <ellipse cx={cx - 7} cy={cy + 4} rx={3.8} ry={4.4} fill="#FFFFFF" />
          <circle cx={cx - 7 + olhar} cy={cy + 4.6} r={2.1} fill="#0A0A0B" />
          <path d={`M${cx + 3.5} ${cy + 4.5} q3.5 -3.2 7 0`} stroke="#0A0A0B" strokeWidth={1.8} fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          {/* sobrancelhas */}
          <path d={`M${cx - 10} ${cy - 1} q3 -2 6 0`} stroke={CABELO} strokeWidth={1.6} fill="none" strokeLinecap="round" />
          <path d={`M${cx + 4} ${cy - 1} q3 -2 6 0`} stroke={CABELO} strokeWidth={1.6} fill="none" strokeLinecap="round" />
          {/* olhos */}
          <ellipse cx={cx - 7} cy={cy + 4} rx={3.6} ry={4} fill="#FFFFFF" />
          <ellipse cx={cx + 7} cy={cy + 4} rx={3.6} ry={4} fill="#FFFFFF" />
          <circle cx={cx - 7 + olhar} cy={cy + 4.4} r={2} fill="#0A0A0B" />
          <circle cx={cx + 7 + olhar} cy={cy + 4.4} r={2} fill="#0A0A0B" />
        </>
      )}
      {/* bochechas */}
      <circle cx={cx - 11} cy={cy + 10} r={2.4} fill="#E07A5F" opacity={0.35} />
      <circle cx={cx + 11} cy={cy + 10} r={2.4} fill="#E07A5F" opacity={0.35} />
      {travesso ? (
        <>
          {/* sorriso de lado com a língua de fora */}
          <path d={`M${cx - 6} ${cy + 11} Q${cx + 1} ${cy + 15} ${cx + 7} ${cy + 9}`} stroke="#5B2323" strokeWidth={1.8} fill="none" strokeLinecap="round" />
          <path d={`M${cx + 1} ${cy + 13} q1.5 5 4.5 3.2 q2 -1.4 0.6 -5.2 Z`} fill="#E36B7A" />
          <path d={`M${cx + 3.2} ${cy + 13.4} l0.8 3`} stroke="#B84A5A" strokeWidth={0.8} strokeLinecap="round" />
        </>
      ) : (
        <>
          {/* sorriso */}
          <path d={`M${cx - 6} ${cy + 10} Q${cx} ${cy + 17} ${cx + 6} ${cy + 10} Z`} fill="#5B2323" />
          <path d={`M${cx - 4.5} ${cy + 10.6} Q${cx} ${cy + 12.6} ${cx + 4.5} ${cy + 10.6} Z`} fill="#FFFFFF" />
        </>
      )}
    </g>
  );
}

function Camiseta({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path
        d={`M${x - 15} ${y} Q${x} ${y - 4} ${x + 15} ${y} L${x + 16} ${y + 38} Q${x} ${y + 42} ${x - 16} ${y + 38} Z`}
        fill={CAMISA}
        stroke={OURO}
        strokeWidth={1.4}
      />
      <text
        x={x}
        y={y + 24}
        textAnchor="middle"
        fontSize="11"
        fontWeight="700"
        fontFamily="system-ui, sans-serif"
        fill={OURO}
      >
        LB
      </text>
    </g>
  );
}

// Corda torcida (base + listras claras).
export function Corda({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <g strokeLinecap="round">
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#9C7745" strokeWidth={4} />
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#D8B47A" strokeWidth={2.2} strokeDasharray="3 4" />
    </g>
  );
}

// Pendurado na corda: mãos para cima, uma perna enrolada na corda.
export function BartNaCorda({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 210" className={className} aria-hidden="true">
      <Corda x1={60} y1={0} x2={60} y2={206} />
      {/* braços (atrás da cabeça) */}
      <path d="M47 100 Q38 66 55 24" stroke={PELE} strokeWidth={8.5} fill="none" strokeLinecap="round" />
      <path d="M73 100 Q82 72 65 42" stroke={PELE} strokeWidth={8.5} fill="none" strokeLinecap="round" />
      <path d="M47 101 Q44 93 44 87" stroke={CAMISA} strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M73 101 Q76 93 76 87" stroke={CAMISA} strokeWidth={12} fill="none" strokeLinecap="round" />
      {/* pescoço e cabeça */}
      <rect x={55} y={86} width={10} height={9} fill={PELE_SOMBRA} />
      <Cabeca cx={60} cy={73} travesso />
      {/* pernas */}
      <path d="M53 133 Q73 148 63 168" stroke={CALCA} strokeWidth={11} fill="none" strokeLinecap="round" />
      <path d="M67 133 Q75 160 70 186" stroke={CALCA} strokeWidth={11} fill="none" strokeLinecap="round" />
      <ellipse cx={58} cy={172} rx={8} ry={4.5} fill={TENIS} transform="rotate(-20 58 172)" />
      <path d="M52 174 l11 -4" stroke={OURO} strokeWidth={1.6} />
      <ellipse cx={73} cy={191} rx={8.5} ry={4.5} fill={TENIS} transform="rotate(8 73 191)" />
      <path d="M66 191 l13 2" stroke={OURO} strokeWidth={1.6} />
      <Camiseta x={60} y={96} />
      {/* corda passando na frente da perna enrolada */}
      <Corda x1={60} y1={150} x2={60} y2={166} />
      {/* mãos segurando a corda */}
      <circle cx={56} cy={24} r={5.5} fill={PELE} />
      <path d="M52 22 h8" stroke={PELE_SOMBRA} strokeWidth={1.2} />
      <circle cx={64} cy={42} r={5.5} fill={PELE} />
      <path d="M60 40 h8" stroke={PELE_SOMBRA} strokeWidth={1.2} />
    </svg>
  );
}

// Busto acenando com um celular na mão. A mão do aceno fica no grupo .bart-aceno
// para poder ser animada por fora.
export function BartAcenando({ className, maoClassName }: { className?: string; maoClassName?: string }) {
  return (
    <svg viewBox="0 0 140 160" className={className} aria-hidden="true">
      {/* braço do aceno, gira no ombro (92, 104) */}
      <g className={maoClassName} style={{ transformOrigin: '92px 104px', transformBox: 'view-box' }}>
        <path d="M92 104 Q112 92 110 60" stroke={PELE} strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d="M92 104 Q100 99 104 94" stroke={CAMISA} strokeWidth={13} fill="none" strokeLinecap="round" />
        <circle cx={110} cy={56} r={7} fill={PELE} />
        <path d="M106 50 v-5 M110 49 v-6 M114 50 v-5" stroke={PELE} strokeWidth={3.4} strokeLinecap="round" />
      </g>
      {/* corpo */}
      <path d="M44 160 Q42 112 70 100 Q98 112 96 160 Z" fill={CAMISA} stroke={OURO} strokeWidth={1.6} />
      <text x={70} y={140} textAnchor="middle" fontSize="15" fontWeight="700" fontFamily="system-ui, sans-serif" fill={OURO}>
        LB
      </text>
      <rect x={64} y={86} width={12} height={14} fill={PELE_SOMBRA} />
      <g transform="translate(70 70) scale(1.45) translate(-70 -70)">
        <Cabeca cx={70} cy={70} olhar={0} />
      </g>
      {/* braço com o celular */}
      <path d="M48 112 Q34 128 44 142" stroke={PELE} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M48 112 Q42 118 40 122" stroke={CAMISA} strokeWidth={13} fill="none" strokeLinecap="round" />
      <rect x={38} y={120} width={16} height={28} rx={3.5} fill="#0A0A0B" stroke={OURO} strokeWidth={1.6} transform="rotate(-12 46 134)" />
      <rect x={41} y={124} width={10} height={18} rx={1.5} fill={OURO} opacity={0.35} transform="rotate(-12 46 134)" />
      <circle cx={47} cy={143} r={5.5} fill={PELE} />
    </svg>
  );
}

// Só o rosto, para usar como avatar pequeno.
export function BartRosto({ className }: { className?: string }) {
  return (
    <svg viewBox="38 40 64 54" className={className} aria-hidden="true">
      <Cabeca cx={70} cy={70} olhar={0} />
    </svg>
  );
}
