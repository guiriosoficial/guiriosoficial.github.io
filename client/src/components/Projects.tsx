import { ExternalLink, Github } from "lucide-react";

/**
 * Projects Component - Cyberpunk Minimalista
 * Grade de projetos com demonstrações ao vivo e links para repositórios
 */

interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link?: string;
  github?: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: "1",
    title: "Design System - Agnes",
    description:
      "Biblioteca de componentes reutilizáveis com Vuetify, reduzindo tempo de desenvolvimento em 40%",
    image: "/images/code-visualization.png",
    tags: ["Vue 3", "Vuetify", "Design System", "TypeScript"],
    featured: true,
  },
  {
    id: "2",
    title: "Micro-frontend Architecture",
    description:
      "Implementação de arquitetura Micro-frontend com Single SPA para escalabilidade entre times",
    image: "/images/tech-network.png",
    tags: ["Single SPA", "Vue.js", "Arquitetura", "Performance"],
    featured: true,
  },
  {
    id: "3",
    title: "Performance Optimization",
    description:
      "Refatoração de aplicação React com redução de tempo de carregamento de 12s para 4s",
    image: "/images/performance-metrics.png",
    tags: ["React", "Performance", "Otimização", "Jest"],
  },
  {
    id: "4",
    title: "GraphQL Integration",
    description:
      "Integração com APIs GraphQL e REST em aplicação Vue.js de alta escala",
    image: "/images/code-visualization.png",
    tags: ["GraphQL", "Vue.js", "APIs", "Axios"],
  },
  {
    id: "5",
    title: "TypeScript Migration",
    description:
      "Migração gradual de JavaScript para TypeScript, reduzindo exceções em produção em 20%",
    image: "/images/tech-network.png",
    tags: ["TypeScript", "JavaScript", "Refatoração", "Jest"],
  },
  {
    id: "6",
    title: "Landing Page Interativa",
    description:
      "Desenvolvimento de landing page interativa com animações e conversão de usuários",
    image: "/images/hero-background.png",
    tags: ["Vue.js", "Interatividade", "Design", "Performance"],
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-20 md:py-32 bg-background border-t border-cyan/10"
    >
      <div className="container max-w-6xl mx-auto px-4">
        {/* Section header */}
        <div className="space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-cyan">Projetos</span>
            <span className="text-foreground"> Destacados</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Seleção de projetos que demonstram expertise em arquitetura front-end,
            performance e escalabilidade
          </p>
        </div>

        {/* Featured projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {projects
            .filter((p) => p.featured)
            .map((project) => (
              <div
                key={project.id}
                className="group relative overflow-hidden rounded-lg border border-cyan/20 hover:border-cyan/50 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-64 md:h-80 overflow-hidden bg-secondary">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="relative p-6 bg-background/95 backdrop-blur-sm">
                  <h3 className="text-xl font-bold text-cyan mb-2">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs font-mono bg-cyan-dark/30 border border-cyan/30 text-cyan rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-cyan hover:text-purple transition-colors"
                      >
                        <ExternalLink size={16} />
                        <span className="text-sm font-medium">Demo</span>
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-cyan hover:text-purple transition-colors"
                      >
                        <Github size={16} />
                        <span className="text-sm font-medium">Código</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* All projects grid */}
        <div className="space-y-4 mb-8">
          <h3 className="text-2xl font-bold text-foreground">
            Mais <span className="text-purple">Projetos</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects
            .filter((p) => !p.featured)
            .map((project) => (
              <div
                key={project.id}
                className="group relative p-6 rounded-lg border border-cyan/20 hover:border-purple/50 bg-secondary/30 hover:bg-secondary/60 transition-all duration-300"
              >
                <h4 className="text-lg font-bold text-cyan mb-2">
                  {project.title}
                </h4>
                <p className="text-sm text-muted-foreground mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-mono bg-purple-dark/20 border border-purple/30 text-purple rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
