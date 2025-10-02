import { useEffect, useRef } from "react";

export const SpaceBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, screenX: 0, screenY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Create stars with velocity
    const stars: Array<{ 
      x: number; 
      y: number; 
      vx: number;
      vy: number;
      baseSpeed: number;
      size: number; 
      opacity: number 
    }> = [];
    const starCount = 400;

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: Math.random() * 0.5 + 0.1,
        baseSpeed: Math.random() * 0.5 + 0.1,
        size: Math.random() * 2,
        opacity: Math.random() * 0.5 + 0.5,
      });
    }

    // Mouse movement with actual screen position
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 50,
        y: (e.clientY / window.innerHeight - 0.5) * 50,
        screenX: e.clientX,
        screenY: e.clientY,
      };
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Animation loop
    let animationId: number;
    const animate = () => {
      ctx.fillStyle = "rgba(1, 1, 5, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {
        // Calculate distance to mouse
        const dx = mouseRef.current.screenX - star.x;
        const dy = mouseRef.current.screenY - star.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const hoverRadius = 150;

        // Repulsion effect when mouse is near
        if (distance < hoverRadius) {
          const force = (hoverRadius - distance) / hoverRadius;
          const angle = Math.atan2(dy, dx);
          star.vx -= Math.cos(angle) * force * 0.5;
          star.vy -= Math.sin(angle) * force * 0.5;
        }

        // Apply velocity with damping
        star.x += star.vx;
        star.y += star.vy + star.baseSpeed;
        
        // Damping
        star.vx *= 0.95;
        star.vy *= 0.95;

        // Wrap around screen
        if (star.y > canvas.height) {
          star.y = 0;
          star.x = Math.random() * canvas.width;
          star.vx = (Math.random() - 0.5) * 0.2;
          star.vy = 0;
        }
        if (star.x < 0) star.x = canvas.width;
        if (star.x > canvas.width) star.x = 0;

        // Apply parallax
        const parallaxX = mouseRef.current.x * (star.size / 2);
        const parallaxY = mouseRef.current.y * (star.size / 2);

        // Calculate hover effects
        const isNearMouse = distance < hoverRadius;
        const hoverIntensity = isNearMouse ? 1 - (distance / hoverRadius) : 0;
        
        // Size grows when hovered
        const currentSize = star.size * (1 + hoverIntensity * 0.5);
        
        // Color shifts from blue to purple when hovered
        const blueAmount = 1 - hoverIntensity;
        const purpleAmount = hoverIntensity;
        const r = Math.floor(0 * blueAmount + 163 * purpleAmount);
        const g = Math.floor(223 * blueAmount + 62 * purpleAmount);
        const b = Math.floor(255 * blueAmount + 255 * purpleAmount);

        // Draw star
        ctx.beginPath();
        ctx.arc(
          star.x + parallaxX, 
          star.y + parallaxY, 
          currentSize, 
          0, 
          Math.PI * 2
        );
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${star.opacity})`;
        ctx.fill();

        // Enhanced glow for hovered or larger stars
        if (star.size > 1.5 || isNearMouse) {
          const glowIntensity = 10 + hoverIntensity * 20;
          ctx.shadowBlur = glowIntensity;
          ctx.shadowColor = `rgba(${r}, ${g}, ${b}, ${0.5 + hoverIntensity * 0.5})`;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-0 pointer-events-none"
        style={{ background: "linear-gradient(180deg, #010105 0%, #0a0e27 100%)" }}
      />
      <div className="ambient-glow" />
    </>
  );
};
