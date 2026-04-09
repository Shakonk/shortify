import { useEffect, useRef } from 'react';

export default function Background() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationId;
    let stars = [];
    let time = 0;

    function resize() {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
      generateStars();
    }

    function generateStars() {
      stars = [];
      const count = Math.floor((canvas.width * canvas.height) / 8000);
      for (let i = 0; i < count; i++) {
        stars.push({
          x:       Math.random() * canvas.width,
          y:       Math.random() * canvas.height * 0.72,
          r:       Math.random() * 1.3 + 0.2,
          opacity: Math.random() * 0.7 + 0.1,
          speed:   Math.random() * 0.004 + 0.001,
          offset:  Math.random() * Math.PI * 2,
        });
      }
    }

    function draw() {
      time += 0.016;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Base background
      ctx.fillStyle = '#08060f';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Large bottom planet glow
      const glowY = canvas.height * 0.95;
      const glowR = canvas.width  * 0.8;
      const glow1 = ctx.createRadialGradient(
        canvas.width / 2, glowY, 0,
        canvas.width / 2, glowY, glowR
      );
      glow1.addColorStop(0,    'rgba(95,  45, 190, 0.9)');
      glow1.addColorStop(0.25, 'rgba(65,  25, 140, 0.6)');
      glow1.addColorStop(0.55, 'rgba(35,  10,  80, 0.25)');
      glow1.addColorStop(1,    'transparent');
      ctx.fillStyle = glow1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Bright inner core glow
      const coreR = canvas.width * 0.42;
      const glow2 = ctx.createRadialGradient(
        canvas.width / 2, canvas.height, 0,
        canvas.width / 2, canvas.height, coreR
      );
      const pulse = 0.55 + 0.08 * Math.sin(time * 0.5);
      glow2.addColorStop(0,    `rgba(145, 80, 255, ${pulse})`);
      glow2.addColorStop(0.35, 'rgba(90,  45, 190, 0.22)');
      glow2.addColorStop(1,    'transparent');
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Side accent glows
      const leftGlow = ctx.createRadialGradient(
        0, canvas.height * 0.85, 0,
        0, canvas.height * 0.85, canvas.width * 0.35
      );
      leftGlow.addColorStop(0,   'rgba(60, 20, 140, 0.3)');
      leftGlow.addColorStop(1,   'transparent');
      ctx.fillStyle = leftGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const rightGlow = ctx.createRadialGradient(
        canvas.width, canvas.height * 0.85, 0,
        canvas.width, canvas.height * 0.85, canvas.width * 0.35
      );
      rightGlow.addColorStop(0,   'rgba(29, 100, 158, 0.2)');
      rightGlow.addColorStop(1,   'transparent');
      ctx.fillStyle = rightGlow;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Dot grid
      const spacing = 28;
      ctx.fillStyle = 'rgba(200, 180, 255, 0.07)';
      for (let x = 0; x < canvas.width; x += spacing) {
        for (let y = 0; y < canvas.height; y += spacing) {
          ctx.beginPath();
          ctx.arc(x, y, 0.7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Horizon line position
      const lineY = canvas.height * 0.76;

      // Horizon glow beneath
      const horizGlow = ctx.createLinearGradient(0, lineY - 30, 0, lineY + 90);
      horizGlow.addColorStop(0,   'rgba(150, 110, 255, 0.28)');
      horizGlow.addColorStop(0.4, 'rgba(100,  60, 220, 0.12)');
      horizGlow.addColorStop(1,   'transparent');
      ctx.fillStyle = horizGlow;
      ctx.fillRect(0, lineY - 30, canvas.width, 120);

      // Horizon line
      const lineGrad = ctx.createLinearGradient(0, 0, canvas.width, 0);
      lineGrad.addColorStop(0,    'transparent');
      lineGrad.addColorStop(0.1,  'rgba(160, 130, 255, 0.25)');
      lineGrad.addColorStop(0.5,  'rgba(210, 185, 255, 0.9)');
      lineGrad.addColorStop(0.9,  'rgba(160, 130, 255, 0.25)');
      lineGrad.addColorStop(1,    'transparent');
      ctx.strokeStyle = lineGrad;
      ctx.lineWidth   = 1;
      ctx.shadowColor = 'rgba(180, 150, 255, 0.8)';
      ctx.shadowBlur  = 8;
      ctx.beginPath();
      ctx.moveTo(0,             lineY);
      ctx.lineTo(canvas.width,  lineY);
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Twinkling stars
      stars.forEach((star) => {
        const twinkle = 0.55 + 0.45 * Math.sin(time * star.speed * 60 + star.offset);
        const op      = Math.max(0, Math.min(1, star.opacity * twinkle));
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(225, 215, 255, ${op})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position:   'fixed',
        top:        0,
        left:       0,
        width:      '100%',
        height:     '100%',
        zIndex:     0,
        pointerEvents: 'none',
      }}
    />
  );
}