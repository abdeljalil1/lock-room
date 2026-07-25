/** Semi-circular gauge, 1–5, that turns red at level 4. */
const ARC = "M4 28 A 22 22 0 0 1 48 28";
const ARC_LENGTH = 69;

export function FearDial({ level, label }: { level: number; label: string }) {
  const dash = `${(level / 5) * ARC_LENGTH} ${ARC_LENGTH}`;
  const angle = -90 + (level - 1) * 45;
  const color = level >= 4 ? "var(--color-alarm)" : "var(--color-brass)";

  return (
    <svg width="52" height="30" viewBox="0 0 52 30" role="img" aria-label={label}>
      <path d={ARC} fill="none" stroke="var(--color-rule)" strokeWidth="3" />
      <path
        d={ARC}
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeDasharray={dash}
        strokeLinecap="round"
      />
      <line
        x1="26"
        y1="28"
        x2="26"
        y2="10"
        stroke="var(--color-ink)"
        strokeWidth="2"
        strokeLinecap="round"
        transform={`rotate(${angle} 26 28)`}
      />
      <circle cx="26" cy="28" r="2.5" fill="var(--color-brass)" />
    </svg>
  );
}
