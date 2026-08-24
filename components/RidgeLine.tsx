interface RidgeLineProps {
  className?: string;
  color?: string;
  opacity?: number;
}

/**
 * A single hairline contour tracing a low desert-mountain skyline — a
 * quiet, brand-appropriate nod to the Las Vegas valley's Spring
 * Mountains backdrop, without leaning into a Western or casino theme.
 * Used as a section divider and hero watermark, never louder than a rule.
 */
export default function RidgeLine({
  className = '',
  color = '#B08D57',
  opacity = 1,
}: RidgeLineProps) {
  return (
    <svg
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0,100 L120,100 L180,55 L230,80 L310,30 L365,72 L430,95 L470,50 L560,95 L610,40 L660,95 L760,20 L820,95 L900,60 L960,95 L1040,45 L1100,90 L1180,60 L1250,95 L1320,70 L1440,95"
        fill="none"
        stroke={color}
        strokeOpacity={opacity}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
