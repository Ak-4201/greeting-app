import { useEffect, useState } from 'react';

const DURATION_MS = 1800;

export function GlowingBurstAnimation() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), DURATION_MS);
    return () => clearTimeout(t);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="glowing-burst"
      role="presentation"
      aria-hidden
    >
      <div className="glowing-burst-ring ring-1" />
      <div className="glowing-burst-ring ring-2" />
      <div className="glowing-burst-ring ring-3" />
      <div className="glowing-burst-core" />
    </div>
  );
}
