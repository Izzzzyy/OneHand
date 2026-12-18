interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Renderiza el logotipo oficial de Oh! One Hand respetando sus proporciones originales.
 * - variant="dark": utiliza /images/logo-oh-negro.png para fondos claros.
 * - variant="light": utiliza /images/logo-oh-blanco.png acompañado de "One Hand" fino sobre fondos oscuros.
 */
export function BrandLogo({
  variant = 'dark',
  size = 'md',
  className = '',
}: BrandLogoProps) {
  if (variant === 'light') {
    const widthMap = {
      sm: 'w-20',
      md: 'w-28',
      lg: 'w-40 sm:w-44',
    };
    const subTextMap = {
      sm: 'text-[10px] tracking-[0.22em] mt-1',
      md: 'text-xs tracking-[0.24em] mt-1.5',
      lg: 'text-sm sm:text-base tracking-[0.26em] mt-2',
    };

    return (
      <div className={`inline-flex flex-col items-center select-none ${className}`}>
        <div className={`relative aspect-[2.05/1] overflow-hidden ${widthMap[size]}`}>
          <img
            src="/images/logo-oh-blanco.png"
            alt="Oh! One Hand"
            className="w-[136%] max-w-none h-auto absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          />
        </div>
        <span className={`font-light text-white/95 leading-none ${subTextMap[size]}`}>
          One Hand
        </span>
      </div>
    );
  }

  const darkWidthMap = {
    sm: 'w-20',
    md: 'w-24 sm:w-28',
    lg: 'w-36 sm:w-40',
  };

  return (
    <div
      className={`relative aspect-[1.72/1] overflow-hidden select-none ${darkWidthMap[size]} ${className}`}
    >
      <img
        src="/images/logo-oh-negro.png"
        alt="Oh! One Hand"
        className="w-[120%] max-w-none h-auto absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[54.86%] mix-blend-multiply pointer-events-none"
      />
    </div>
  );
}
