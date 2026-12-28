'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
  PhoneIcon,
  WatchIcon,
  EarbudsIcon,
  UserIcon,
  CaseIcon,
  ScreenProtectorIcon,
  ChargerIcon,
} from './icons/BrandIcons';

// Produtos saem da borda do anel e vão até o "Você" no centro, em loop.
// As partidas são intercaladas para sempre haver algo a caminho do cliente.
const DURACAO = 4.8; // segundos de cada viagem
const RAIO = 40; // distância da partida até o centro, em % do quadro

type Item = {
  Icon: (p: { className?: string }) => JSX.Element;
  label: string;
  angulo: number; // graus; 0 = direita, 90 = baixo
  comTexto?: boolean;
};

const itens: Item[] = [
  { Icon: WatchIcon, label: 'Relógio', angulo: -150 },
  { Icon: CaseIcon, label: 'Capinhas', angulo: -90, comTexto: true },
  { Icon: PhoneIcon, label: 'Celular', angulo: -30 },
  { Icon: ScreenProtectorIcon, label: 'Películas', angulo: 30, comTexto: true },
  { Icon: EarbudsIcon, label: 'Fone', angulo: 90 },
  { Icon: ChargerIcon, label: 'Acessórios', angulo: 150, comTexto: true },
];

// Momentos da viagem: aparece (0→0.15), segue até o cliente, some ao chegar (0.85→1).
const TEMPOS = [0, 0.15, 0.85, 1];

function trajeto(angulo: number) {
  const rad = (angulo * Math.PI) / 180;
  const pos = (p: number) => ({
    x: 50 + RAIO * Math.cos(rad) * (1 - p),
    y: 50 + RAIO * Math.sin(rad) * (1 - p),
  });
  // posição em cada momento da viagem (anda devagar no começo e acelera perto do cliente)
  const pontos = [pos(0), pos(0.04), pos(0.88), pos(1)];
  return {
    left: pontos.map((p) => `${p.x}%`),
    top: pontos.map((p) => `${p.y}%`),
    inicio: pontos[0],
  };
}

export default function HeroOrbit() {
  const reduzir = useReducedMotion();

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {itens.map(({ Icon, label, angulo, comTexto }, i) => {
        const t = trajeto(angulo);
        const visual = comTexto
          ? 'gap-2 rounded-full px-3.5 py-2 text-xs sm:text-sm'
          : 'h-14 w-14 sm:h-16 sm:w-16 justify-center rounded-2xl';

        return (
          <motion.div
            key={label}
            className={`absolute flex items-center border border-gold/30 bg-ink/85 text-gold-bright shadow-[0_0_30px_rgba(217,166,54,0.15)] backdrop-blur-sm whitespace-nowrap ${visual}`}
            style={{
              x: '-50%',
              y: '-50%',
              // parado (sem animação): fica a meio caminho, visível
              left: `${reduzir ? 50 + (t.inicio.x - 50) * 0.75 : t.inicio.x}%`,
              top: `${reduzir ? 50 + (t.inicio.y - 50) * 0.75 : t.inicio.y}%`,
              opacity: reduzir ? 1 : 0,
            }}
            animate={
              reduzir
                ? undefined
                : {
                    left: t.left,
                    top: t.top,
                    opacity: [0, 1, 1, 0],
                    scale: [0.85, 1, 0.8, 0.3],
                  }
            }
            transition={
              reduzir
                ? undefined
                : {
                    duration: DURACAO,
                    times: TEMPOS,
                    ease: ['easeOut', 'easeIn', 'easeIn'],
                    repeat: Infinity,
                    delay: (i * DURACAO) / itens.length,
                  }
            }
          >
            <Icon className={comTexto ? 'h-5 w-5' : 'h-7 w-7 sm:h-8 sm:w-8'} />
            {comTexto && <span className="text-bone">{label}</span>}
          </motion.div>
        );
      })}

      {/* Cliente no centro: pulsa a cada chegada */}
      <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        {!reduzir && (
          <motion.span
            className="absolute inset-0 rounded-full border border-gold/50"
            animate={{ scale: [1, 1.6], opacity: [0.7, 0] }}
            transition={{
              duration: DURACAO / itens.length,
              ease: 'easeOut',
              repeat: Infinity,
              delay: DURACAO * 0.95,
            }}
          />
        )}
        <div className="relative flex h-24 w-24 sm:h-28 sm:w-28 flex-col items-center justify-center rounded-full border border-gold/50 bg-gradient-to-b from-[#2a2110] to-ink text-gold-bright shadow-[0_0_50px_rgba(217,166,54,0.25)]">
          <UserIcon className="h-8 w-8 sm:h-9 sm:w-9" />
          <span className="mt-1 font-display text-sm sm:text-base text-bone">Você</span>
        </div>
      </div>
    </div>
  );
}
