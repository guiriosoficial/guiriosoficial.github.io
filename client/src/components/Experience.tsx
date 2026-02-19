/**
 * Experience Component - Cyberpunk Minimalista
 * Timeline de experiências profissionais com bullets descritivos
 */

interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string[];
  technologies: string[];
  current?: boolean;
}

const experiences: Experience[] = [
  {
    id: "1",
    company: "TMB (Grupo Império 55)",
    position: "Desenvolvedor Full-Stack",
    period: "Jun 2025 - Presente",
    current: true,
    description: [
      "Desenvolvimento de aplicações web escaláveis com React e Next.js, focadas em performance",
      "Criação e manutenção de APIs em .NET Core integradas a sistemas financeiros de alto volume",
      "Modelagem e otimização de dados com PostgreSQL, reduzindo tempo de consultas em até 45%",
      "Integração assíncrona com Azure Service Bus para desacoplamento entre serviços",
      "Atuação em ambientes produtivos críticos com foco em estabilidade e suporte",
    ],
    technologies: ["React", "Next.js", ".NET Core", "PostgreSQL", "Azure"],
  },
  {
    id: "2",
    company: "Agnes (Grupo AG Capital)",
    position: "Desenvolvedor Front-End",
    period: "Jul 2024 - Mai 2025",
    description: [
      "Desenvolvimento e evolução de aplicações web em Vue 2 e Vue 3 em ambiente de alta escala",
      "Refatoração de componentes legados com Design System, reduzindo tempo de desenvolvimento em 40%",
      "Implementação de biblioteca de componentes reutilizáveis com Vuetify",
      "Integração com APIs REST e colaboração em ajustes no back-end em Java (Spring Boot)",
      "Aumento de manutenibilidade e consistência visual através de Design System",
    ],
    technologies: ["Vue 3", "Vue 2", "Vuetify", "Design System", "TypeScript"],
  },
  {
    id: "3",
    company: "Softplan",
    position: "Desenvolvedor Full-Stack",
    period: "Ago 2023 - Mai 2024",
    description: [
      "Implementação de arquitetura Micro-frontend com Single SPA para escalabilidade entre times",
      "Desenvolvimento de features para plataformas web e mobile em ambiente de alta escala",
      "Migração tecnológica (Vue 2 → Vue 3, Vuex → Pinia) aumentando estabilidade",
      "Criação e padronização de Design System acelerando desenvolvimento entre times",
      "Implementação de Back-for-Front (BFF) em Node.js para independência de desenvolvimento",
    ],
    technologies: ["Single SPA", "Vue.js", "Node.js", "Pinia", "Design System"],
  },
  {
    id: "4",
    company: "A3 Data",
    position: "Desenvolvedor Front-End",
    period: "Jun 2022 - Jul 2023",
    description: [
      "Desenvolvimento de aplicações React integradas a APIs REST e GraphQL",
      "Refatoração de código aplicando boas práticas e padrões de arquitetura",
      "Aumento de produtividade do time em 1.5x através de refatoração",
      "Implementação de testes automatizados com Jest elevando confiabilidade",
      "Criação de Design System e biblioteca de componentes para consistência visual",
    ],
    technologies: ["React", "GraphQL", "Jest", "Design System", "TypeScript"],
  },
  {
    id: "5",
    company: "Locaweb",
    position: "Desenvolvedor Front-End",
    period: "Nov 2021 - Jun 2022",
    description: [
      "Manutenção e evolução de aplicações web em ambiente corporativo de grande escala",
      "Contato com código legado e fluxos de suporte a produto",
      "Colaboração com times multidisciplinares seguindo processos ágeis",
      "Participação em melhorias contínuas de performance e UX",
    ],
    technologies: ["JavaScript", "Vue.js", "CSS", "Scrum"],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 md:py-32 bg-background border-t border-cyan/10"
    >
      <div className="container max-w-4xl mx-auto px-4">
        {/* Section header */}
        <div className="space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-cyan">Experiência</span>
            <span className="text-foreground"> Profissional</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Trajetória profissional com foco em arquitetura, performance e
            liderança técnica
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan to-purple transform md:-translate-x-1/2" />

          {/* Experience items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative">
                {/* Timeline dot */}
                <div
                  className={`absolute left-0 md:left-1/2 top-0 w-4 h-4 rounded-full transform -translate-x-1.5 md:-translate-x-2 ${
                    exp.current
                      ? "bg-cyan border-2 border-background shadow-lg shadow-cyan/50"
                      : "bg-purple border-2 border-background"
                  }`}
                />

                {/* Content */}
                <div
                  className={`md:w-1/2 ${
                    index % 2 === 0 ? "md:ml-auto md:pl-8" : "md:pr-8"
                  }`}
                >
                  <div className="ml-8 md:ml-0 p-6 rounded-lg border border-cyan/20 hover:border-cyan/50 bg-secondary/30 hover:bg-secondary/60 transition-all duration-300">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-cyan">
                          {exp.position}
                        </h3>
                        <p className="text-sm text-purple font-semibold">
                          {exp.company}
                        </p>
                      </div>
                      {exp.current && (
                        <span className="px-3 py-1 text-xs font-mono bg-cyan-dark/30 border border-cyan/50 text-cyan rounded">
                          Atual
                        </span>
                      )}
                    </div>

                    {/* Period */}
                    <p className="text-xs text-muted-foreground mb-4">
                      {exp.period}
                    </p>

                    {/* Description */}
                    <ul className="space-y-2 mb-4">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex gap-2 text-sm text-foreground">
                          <span className="text-cyan flex-shrink-0">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 text-xs font-mono bg-purple-dark/20 border border-purple/30 text-purple rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
