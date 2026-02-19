import { useEffect, useRef } from "react";

/**
 * CodeFlow Component
 * Animação de linhas de código fluindo como background
 */

export default function CodeFlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();

    // Code lines
    const codeLines = [
      "const architecture = 'scalable';",
      "function optimize() { return performance++; }",
      "const design = { system: true, components: [] };",
      "async function deploy() { await build(); }",
      "interface Frontend { performance: 'high'; }",
      "const state = reactive({ count: 0 });",
      "export default Portfolio;",
    ];

    // Particles for code flow
    const particles: Array<{
      x: number;
      y: number;
      text: string;
      opacity: number;
      speed: number;
    }> = [];

    const createCodeLine = () => {
      const randomLine =
        codeLines[Math.floor(Math.random() * codeLines.length)];
      particles.push({
        x: Math.random() * canvas.width,
        y: -20,
        text: randomLine,
        opacity: 1,
        speed: Math.random() * 0.5 + 0.3,
      });
    };

    const animate = () => {
      // Clear canvas
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.y += p.speed;
        p.opacity -= 0.003;

        if (p.opacity <= 0 || p.y > canvas.height) {
          particles.splice(i, 1);
          continue;
        }

        // Draw code line
        ctx.font = "12px 'Roboto Mono'";
        ctx.fillStyle = `rgba(0, 217, 255, ${p.opacity * 0.3})`;
        ctx.fillText(p.text, p.x, p.y);
      }

      // Create new code lines occasionally
      if (Math.random() < 0.02) {
        createCodeLine();
      }

      requestAnimationFrame(animate);
    };

    animate();

    // Handle resize
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full opacity-30 pointer-events-none"
    />
  );
}
