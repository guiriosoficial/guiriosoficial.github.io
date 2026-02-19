/**
 * Skills Component - Cyberpunk Minimalista
 * Matriz de habilidades com indicadores de proficiência
 */

interface SkillCategory {
  title: string;
  color: string;
  skills: Array<{
    name: string;
    proficiency: number; // 0-100
  }>;
}

const skillCategories: SkillCategory[] = [
  {
    title: "Front-End",
    color: "cyan",
    skills: [
      { name: "React.js", proficiency: 95 },
      { name: "Vue.js", proficiency: 95 },
      { name: "TypeScript", proficiency: 90 },
      { name: "Next.js", proficiency: 90 },
      { name: "HTML5/CSS3", proficiency: 95 },
      { name: "Tailwind CSS", proficiency: 90 },
    ],
  },
  {
    title: "Arquitetura & Padrões",
    color: "purple",
    skills: [
      { name: "Design Systems", proficiency: 95 },
      { name: "Micro-frontends", proficiency: 85 },
      { name: "SOLID", proficiency: 90 },
      { name: "Clean Code", proficiency: 90 },
      { name: "BFF Pattern", proficiency: 85 },
      { name: "Clean Architecture", proficiency: 85 },
    ],
  },
  {
    title: "Testes & Qualidade",
    color: "cyan",
    skills: [
      { name: "Jest", proficiency: 90 },
      { name: "Cypress", proficiency: 85 },
      { name: "Playwright", proficiency: 80 },
      { name: "Testing Library", proficiency: 90 },
      { name: "Unit Testing", proficiency: 95 },
      { name: "E2E Testing", proficiency: 85 },
    ],
  },
  {
    title: "Back-End & Dados",
    color: "purple",
    skills: [
      { name: "Node.js", proficiency: 85 },
      { name: ".NET Core", proficiency: 80 },
      { name: "PostgreSQL", proficiency: 85 },
      { name: "MongoDB", proficiency: 80 },
      { name: "APIs REST", proficiency: 95 },
      { name: "GraphQL", proficiency: 85 },
    ],
  },
  {
    title: "Ferramentas & DevOps",
    color: "cyan",
    skills: [
      { name: "Git", proficiency: 95 },
      { name: "Docker", proficiency: 80 },
      { name: "CI/CD", proficiency: 85 },
      { name: "Linux", proficiency: 85 },
      { name: "Azure", proficiency: 80 },
      { name: "Figma", proficiency: 80 },
    ],
  },
  {
    title: "Gestão & Processos",
    color: "purple",
    skills: [
      { name: "Scrum", proficiency: 90 },
      { name: "Kanban", proficiency: 85 },
      { name: "Liderança Técnica", proficiency: 85 },
      { name: "Mentoring", proficiency: 80 },
      { name: "Code Review", proficiency: 95 },
      { name: "Comunicação", proficiency: 90 },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-20 md:py-32 bg-secondary/20 border-t border-cyan/10"
    >
      <div className="container max-w-6xl mx-auto px-4">
        {/* Section header */}
        <div className="space-y-4 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="text-purple">Habilidades</span>
            <span className="text-foreground"> & Expertise</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Proficiência técnica em arquitetura front-end, performance,
            escalabilidade e liderança de times
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 rounded-lg border border-cyan/20 hover:border-cyan/50 bg-background/50 hover:bg-background/80 transition-all duration-300"
            >
              {/* Category title */}
              <h3
                className={`text-lg font-bold mb-6 ${
                  category.color === "cyan" ? "text-cyan" : "text-purple"
                }`}
              >
                {category.title}
              </h3>

              {/* Skills list */}
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    {/* Skill name and proficiency */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">
                        {skill.name}
                      </span>
                      <span
                        className={`text-xs font-mono ${
                          category.color === "cyan"
                            ? "text-cyan"
                            : "text-purple"
                        }`}
                      >
                        {skill.proficiency}%
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div className="h-2 bg-secondary rounded-full overflow-hidden border border-cyan/10">
                      <div
                        className={`h-full transition-all duration-500 ${
                          category.color === "cyan"
                            ? "bg-gradient-to-r from-cyan to-cyan/50"
                            : "bg-gradient-to-r from-purple to-purple/50"
                        }`}
                        style={{
                          width: `${skill.proficiency}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Summary stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="p-6 rounded-lg border border-purple/20 bg-purple-dark/20 text-center">
            <div className="text-3xl font-bold text-cyan mb-2">6+</div>
            <p className="text-sm text-muted-foreground">Anos de Experiência</p>
          </div>
          <div className="p-6 rounded-lg border border-cyan/20 bg-cyan-dark/20 text-center">
            <div className="text-3xl font-bold text-purple mb-2">15+</div>
            <p className="text-sm text-muted-foreground">Tecnologias</p>
          </div>
          <div className="p-6 rounded-lg border border-purple/20 bg-purple-dark/20 text-center">
            <div className="text-3xl font-bold text-cyan mb-2">50+</div>
            <p className="text-sm text-muted-foreground">Projetos Entregues</p>
          </div>
          <div className="p-6 rounded-lg border border-cyan/20 bg-cyan-dark/20 text-center">
            <div className="text-3xl font-bold text-purple mb-2">5</div>
            <p className="text-sm text-muted-foreground">Empresas</p>
          </div>
        </div>
      </div>
    </section>
  );
}
