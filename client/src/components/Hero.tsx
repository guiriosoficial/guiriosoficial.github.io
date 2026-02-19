import { useEffect, useRef } from "react";
import { Github, ExternalLink } from "lucide-react";
import ParticleField from "./ParticleField";

/**
 * Hero Component - Cyberpunk Minimalista
 * Seção de destaque com nome, descrição e ícones de tecnologia
 * Design: Assimétrico com elementos flutuantes
 */
export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Particle system for background animation
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
    }> = [];

    const createParticle = () => {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        life: 1,
        maxLife: Math.random() * 2 + 1,
      });
    };

    // Create initial particles
    for (let i = 0; i < 20; i++) {
      createParticle();
    }

    const animate = () => {
      // Clear canvas
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1 / (60 * p.maxLife);

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        // Draw particle
        ctx.fillStyle = `rgba(0, 217, 255, ${p.life * 0.3})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Create new particles occasionally
      if (Math.random() < 0.3) {
        createParticle();
      }

      requestAnimationFrame(animate);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const technologies = [
    { name: "React", color: "text-cyan" },
    { name: "Vue.js", color: "text-cyan" },
    { name: "TypeScript", color: "text-purple" },
    { name: "Next.js", color: "text-cyan" },
    { name: "Node.js", color: "text-cyan" },
    { name: ".NET", color: "text-purple" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Particle field */}
      <ParticleField density={0.3} color="#00d9ff" interactive={true} />
      
      {/* Background canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />

      {/* Background image */}
      <div
        className="absolute inset-0 w-full h-full opacity-20"
        style={{
          backgroundImage: "url(/images/hero-background.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />

      {/* Content */}
      <div className="relative z-10 container max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left column - Text content */}
          <div className="space-y-8">
            {/* Main heading */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter">
                <span className="text-cyan">Guilherme</span>
                <br />
                <span className="text-foreground">Rios</span>
              </h1>
              <p className="text-xl md:text-2xl text-purple font-semibold">
                Frontend Architect
              </p>
            </div>

            {/* Description */}
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg">
              Desenvolvedor Full-Stack com 6+ anos de experiência em arquitetura front-end, performance e escalabilidade. Especialista em Design Systems e construção de aplicações web de alta performance.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="https://github.com/guilhermerios"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-cyan text-black font-semibold rounded hover:shadow-lg hover:shadow-cyan/50 transition-all duration-300 transform hover:scale-105"
              >
                <Github size={20} />
                GitHub
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 px-6 py-3 border border-purple text-purple font-semibold rounded hover:bg-purple-dark transition-all duration-300"
              >
                <ExternalLink size={20} />
                Contato
              </a>
            </div>

            {/* Tech stack */}
            <div className="pt-8 border-t border-cyan/20">
              <p className="text-sm text-muted-foreground mb-4">
                Tecnologias principais
              </p>
              <div className="flex flex-wrap gap-3">
                {technologies.map((tech) => (
                  <span
                    key={tech.name}
                    className={`px-3 py-1 text-sm font-mono border border-cyan/30 rounded ${tech.color} bg-cyan-dark/30`}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right column - Visual element */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-md">
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan/10 to-purple/10 rounded-lg blur-3xl" />

              {/* Code visualization image */}
              <img
                src="/images/code-visualization.png"
                alt="Code visualization"
                className="relative w-full h-full object-cover rounded-lg border border-cyan/20"
              />

              {/* Glow effect */}
              <div className="absolute inset-0 rounded-lg border border-cyan/50 shadow-lg shadow-cyan/20" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-muted-foreground">Scroll</span>
          <div className="w-6 h-10 border border-cyan rounded-full flex items-center justify-center">
            <div className="w-1 h-2 bg-cyan rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}
