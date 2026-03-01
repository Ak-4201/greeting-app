import { useEffect, useRef } from 'react';

const STREAMER_COLORS = ['#5c4033', '#2d4a3e', '#6b5344', '#3d5a4c', '#8b7355'];
const DURATION_MS = 2000;

interface Streamer {
  x: number;
  y: number;
  angle: number;
  length: number;
  color: string;
  segments: { x: number; y: number }[];
  progress: number;
  speed: number;
}

export function PartyPopperAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setSize();
    window.addEventListener('resize', setSize);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const streamerCount = 24;

    const streamers: Streamer[] = [];
    for (let i = 0; i < streamerCount; i++) {
      const angle = (i / streamerCount) * Math.PI * 2 + Math.random() * 0.3;
      const segmentCount = 8 + Math.floor(Math.random() * 6);
      const segments = [{ x: 0, y: 0 }];
      let lx = 0, ly = 0;
      for (let s = 0; s < segmentCount; s++) {
        lx += (Math.random() - 0.5) * 25;
        ly += 15 + Math.random() * 20;
        segments.push({ x: lx, y: ly });
      }
      streamers.push({
        x: centerX,
        y: centerY,
        angle,
        length: 120 + Math.random() * 80,
        color: STREAMER_COLORS[i % STREAMER_COLORS.length],
        segments,
        progress: 0,
        speed: 0.02 + Math.random() * 0.02,
      });
    }

    const start = performance.now();
    let rafId: number;

    const tick = () => {
      const elapsed = performance.now() - start;
      if (elapsed > DURATION_MS) {
        window.removeEventListener('resize', setSize);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      streamers.forEach((st) => {
        st.progress = Math.min(1, st.progress + st.speed);
        const ease = 1 - Math.pow(1 - st.progress, 2);

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(st.angle);

        ctx.strokeStyle = st.color;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        const visibleSegments = Math.ceil(st.segments.length * ease);
        for (let i = 0; i < visibleSegments && i < st.segments.length; i++) {
          const seg = st.segments[i];
          if (i === 0) ctx.moveTo(seg.x * ease, seg.y * ease);
          else ctx.lineTo(seg.x * ease, seg.y * ease);
        }
        ctx.stroke();
        ctx.restore();
      });

      rafId = requestAnimationFrame(tick);
    };

    tick();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', setSize);
    };
  }, []);

  return <canvas ref={canvasRef} className="animation-canvas" aria-hidden />;
}
