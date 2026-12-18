import type { SVGProps } from 'react';

interface StarProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

/**
 * Estrella geométrica de cuatro puntas característica de la identidad Oh! One Hand.
 */
export function StarFourPoint({ size = 16, className = '', ...props }: StarProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 1.5C13.15 8.2 15.8 10.85 22.5 12C15.8 13.15 13.15 15.8 12 22.5C10.85 15.8 8.2 13.15 1.5 12C8.2 10.85 10.85 8.2 12 1.5Z" />
    </svg>
  );
}

interface RobotProps extends SVGProps<SVGSVGElement> {
  size?: number;
  variant?: 'on-light' | 'on-dark';
}

/**
 * Icono minimalista del robot sonriente de Oh! One Hand en trazo monocromático.
 */
export function RobotSmileIcon({
  size = 40,
  variant = 'on-light',
  className = '',
  ...props
}: RobotProps) {
  const stroke = variant === 'on-dark' ? '#FFFFFF' : '#000000';
  const visorFill = variant === 'on-dark' ? '#FFFFFF' : '#000000';
  const faceStroke = variant === 'on-dark' ? '#000000' : '#FFFFFF';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Antena superior con punto circular */}
      <path
        d="M32 16V9"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle
        cx="32"
        cy="6.5"
        r="2.75"
        stroke={stroke}
        strokeWidth="2.2"
      />
      {/* Destellos sutiles junto a la antena */}
      <path
        d="M40 7L43 5M42 11.5H45.5"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Orejeras laterales */}
      <rect
        x="6.5"
        y="27"
        width="5.5"
        height="14"
        rx="2.75"
        stroke={stroke}
        strokeWidth="2.4"
      />
      <rect
        x="52"
        y="27"
        width="5.5"
        height="14"
        rx="2.75"
        stroke={stroke}
        strokeWidth="2.4"
      />

      {/* Casco exterior redondeado */}
      <rect
        x="12"
        y="16"
        width="40"
        height="34"
        rx="16"
        stroke={stroke}
        strokeWidth="2.6"
      />

      {/* Visor interior en contraste */}
      <rect
        x="17.5"
        y="22.5"
        width="29"
        height="21"
        rx="10"
        fill={visorFill}
      />

      {/* Ojos felices curvos */}
      <path
        d="M24 31.5C24.8 29.3 27.6 29.3 28.4 31.5"
        stroke={faceStroke}
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M35.6 31.5C36.4 29.3 39.2 29.3 40 31.5"
        stroke={faceStroke}
        strokeWidth="2.3"
        strokeLinecap="round"
      />

      {/* Sonrisa minimalista */}
      <path
        d="M28.5 36.2C30.4 38.4 33.6 38.4 35.5 36.2"
        stroke={faceStroke}
        strokeWidth="2.2"
        strokeLinecap="round"
      />

      {/* Base / cuello sutil */}
      <path
        d="M22 54.5C25.2 52.8 38.8 52.8 42 54.5"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Diagrama minimalista de nodos y flujos conectados para la tarjeta oscura del Hero.
 */
export function HeroCircuitOverlay({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 330"
      fill="none"
      aria-hidden="true"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Circuito superior derecho */}
      <path
        d="M362 0V46C362 52.6274 367.373 58 374 58H404"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.2"
      />
      <path
        d="M446 58H480C486.627 58 492 63.3726 492 70V132C492 138.627 497.373 144 504 144H520"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.2"
      />
      <path
        d="M425 0V36"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.2"
      />
      {/* Nodo cuadrado redondeado superior derecho */}
      <rect
        x="404"
        y="36"
        width="42"
        height="42"
        rx="10"
        fill="rgba(255,255,255,0.04)"
        stroke="rgba(255,255,255,0.34)"
        strokeWidth="1.2"
      />
      <circle
        cx="425"
        cy="57"
        r="3.2"
        fill="#FFFFFF"
        className="animate-node-pulse"
      />
      <circle
        cx="492"
        cy="104"
        r="2.5"
        fill="#FFFFFF"
        className="animate-node-pulse-delay"
      />

      {/* Circuito inferior izquierdo */}
      <path
        d="M0 198H38C44.6274 198 50 203.373 50 210V248"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.2"
      />
      <path
        d="M112 272H148C154.627 272 160 277.373 160 284V330"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1.2"
      />
      <path
        d="M90 294V330"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="1.2"
      />
      {/* Nodo cuadrado redondeado inferior izquierdo */}
      <rect
        x="68"
        y="250"
        width="44"
        height="44"
        rx="10"
        fill="rgba(255,255,255,0.04)"
        stroke="rgba(255,255,255,0.34)"
        strokeWidth="1.2"
      />
      <circle
        cx="90"
        cy="272"
        r="3.2"
        fill="#FFFFFF"
        className="animate-node-pulse-delay"
      />
      <circle
        cx="50"
        cy="226"
        r="2.5"
        fill="#FFFFFF"
        className="animate-node-pulse"
      />

      {/* Estrellas decorativas flotantes */}
      <path
        d="M96 76C97.4 84.4 100.6 87.6 109 89C100.6 90.4 97.4 93.6 96 102C94.6 93.6 91.4 90.4 83 89C91.4 87.6 94.6 84.4 96 76Z"
        fill="rgba(255,255,255,0.72)"
        className="animate-star-twinkle"
      />
      <path
        d="M126 60C126.7 64.2 128.3 65.8 132.5 66.5C128.3 67.2 126.7 68.8 126 73C125.3 68.8 123.7 67.2 119.5 66.5C123.7 65.8 125.3 64.2 126 60Z"
        fill="rgba(255,255,255,0.45)"
      />
      <path
        d="M420 232C421.5 241.1 424.9 244.5 434 246C424.9 247.5 421.5 250.9 420 260C418.5 250.9 415.1 247.5 406 246C415.1 244.5 418.5 241.1 420 232Z"
        fill="rgba(255,255,255,0.78)"
        className="animate-star-twinkle"
      />
      <path
        d="M446 214C446.8 218.8 448.6 220.6 453.4 221.4C448.6 222.2 446.8 224 446 228.8C445.2 224 443.4 222.2 438.6 221.4C443.4 220.6 445.2 218.8 446 214Z"
        fill="rgba(255,255,255,0.48)"
      />
    </svg>
  );
}

/** Icono monocromático de X (antes Twitter). */
export function XSocialIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

/** Icono lineal monocromático de Instagram. */
export function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

/** Icono lineal monocromático de LinkedIn. */
export function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

