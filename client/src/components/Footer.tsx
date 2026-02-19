import { Github, Linkedin, Twitter, Mail } from "lucide-react";

/**
 * Footer Component - Cyberpunk Minimalista
 * Rodapé com links sociais e informações
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary/30 border-t border-cyan/10">
      <div className="container max-w-6xl mx-auto px-4 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-cyan">Guilherme Rios</h3>
            <p className="text-sm text-muted-foreground">
              Frontend Architect | Performance & Scalability
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-purple">Links Rápidos</h4>
            <div className="space-y-1">
              <a
                href="#projects"
                className="block text-sm text-foreground hover:text-cyan transition-colors"
              >
                Projetos
              </a>
              <a
                href="#skills"
                className="block text-sm text-foreground hover:text-cyan transition-colors"
              >
                Habilidades
              </a>
              <a
                href="#experience"
                className="block text-sm text-foreground hover:text-cyan transition-colors"
              >
                Experiência
              </a>
              <a
                href="#contact"
                className="block text-sm text-foreground hover:text-cyan transition-colors"
              >
                Contato
              </a>
            </div>
          </div>

          {/* Social links */}
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-purple">Redes Sociais</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com/guilhermerios"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-cyan transition-colors"
                title="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com/in/guilhermerios"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-cyan transition-colors"
                title="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://twitter.com/guilhermerios"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-cyan transition-colors"
                title="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="mailto:guilherme.rc.98@gmail.com"
                className="text-foreground hover:text-cyan transition-colors"
                title="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-cyan/10 my-8" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>
            © {currentYear} Guilherme Rios. Todos os direitos reservados.
          </p>
          <p className="text-xs">
            Desenvolvido com <span className="text-cyan">React</span> +{" "}
            <span className="text-purple">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
