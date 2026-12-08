type Props = {
  className?: string;
  fill?: string;
  animatable?: boolean;
};

export default function Wordmark({ className, fill = '#0f0e0a', animatable = false }: Props) {
  return (
    <svg
      viewBox="0 0 1000 165"
      preserveAspectRatio="xMidYMid meet"
      aria-label="sub.set.studios"
      className={`${animatable ? 'wordmark-anim' : ''} ${className ?? ''}`}
      style={{ display: 'block', width: '100%', height: 'auto', overflow: 'visible' }}
    >
      <text
        x="500"
        y="138"
        textAnchor="middle"
        textLength="980"
        lengthAdjust="spacingAndGlyphs"
        fontSize="160"
        letterSpacing="-3"
        fill={fill}
        style={{ fontFamily: 'var(--font-archivo-black)', fontWeight: 900 }}
      >
        [sub.set.studios]
        <tspan fontSize="70" baselineShift="55%">*</tspan>
      </text>
    </svg>
  );
}
