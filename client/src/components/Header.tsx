import { Github, Mail } from "lucide-react";

/**
 * Header Component - Cyberpunk Minimalista
 * Navegação simples com logo e links para GitHub e contato
 */
export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-cyan/20">
      <div className="container flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="text-cyan font-bold text-xl tracking-wider">
            GR
          </div>
          <span className="text-muted-foreground text-sm hidden sm:inline">
            Frontend Architect
          </span>
        </div>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#projects"
            className="text-foreground hover:text-cyan transition-colors text-sm font-medium"
          >
            Projetos
          </a>
          <a
            href="#skills"
            className="text-foreground hover:text-cyan transition-colors text-sm font-medium"
          >
            Habilidades
          </a>
          <a
            href="#experience"
            className="text-foreground hover:text-cyan transition-colors text-sm font-medium"
          >
            Experiência
          </a>
          <a
            href="#contact"
            className="text-foreground hover:text-cyan transition-colors text-sm font-medium"
          >
            Contato
          </a>
        </nav>

        {/* Social Links */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/guiriosoficial"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:text-cyan transition-colors duration-300"
            title="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="mailto:guilherme.rc.98@gmail.com"
            className="text-foreground hover:text-cyan transition-colors duration-300"
            title="Email"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>
    </header>
  );
}
