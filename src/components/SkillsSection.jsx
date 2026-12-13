import { useState } from "react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";

const skills = [
  { name: "JavaScript / TypeScript", level: 88, category: "frontend" },
  { name: "React.js / Redux", level: 87, category: "frontend" },
  { name: "HTML5 / CSS3 / SASS", level: 92, category: "frontend" },
  { name: "Bootstrap / jQuery", level: 82, category: "frontend" },
  { name: "Blazor / MudBlazor", level: 72, category: "frontend" },
  { name: "WCAG 2.2 AA / AODA", level: 82, category: "frontend" },
  { name: "Drupal / SharePoint SPFx", level: 68, category: "frontend" },
  { name: "Node.js / Express.js", level: 80, category: "backend" },
  { name: "C# / .NET", level: 74, category: "backend" },
  { name: "FastAPI / Python", level: 74, category: "backend" },
  { name: "Next.js / REST APIs", level: 78, category: "backend" },
  { name: "Microservices", level: 70, category: "backend" },
  { name: "Java", level: 80, category: "Programming Languages" },
  { name: "TypeScript / JavaScript", level: 88, category: "Programming Languages" },
  { name: "C# / C / C++", level: 76, category: "Programming Languages" },
  { name: "Python", level: 74, category: "Programming Languages" },
  { name: "BrightScript / Visual Basic", level: 68, category: "Programming Languages" },
  { name: "PHP", level: 55, category: "Programming Languages" },
  { name: "MySQL / PostgreSQL", level: 78, category: "databases" },
  { name: "MongoDB / Firebase", level: 72, category: "databases" },
  { name: "MS SQL / Entity Framework", level: 65, category: "databases" },
  { name: "Qdrant / Vector Search", level: 65, category: "databases" },
  { name: "Microsoft Azure / Azure AI Foundry", level: 70, category: "devops" },
  { name: "GitLab CI/CD", level: 70, category: "devops" },
  { name: "Docker / Kubernetes", level: 68, category: "devops" },
  { name: "Git / GitHub / GitLab", level: 90, category: "devops" },
  { name: "Jira / Confluence", level: 80, category: "devops" },
  { name: "SCCM / Hyper-V / VMware", level: 68, category: "devops" },
  { name: "AWS", level: 52, category: "devops" },
  { name: "Microsoft Agents SDK / Copilot Studio", level: 78, category: "AI" },
  { name: "RAG / Embeddings / Semantic Search", level: 72, category: "AI" },
  { name: "Langfuse / Prompt Engineering", level: 70, category: "AI" },
  { name: "Claude / Gemini / Vercel AI SDK", level: 72, category: "AI" },
  { name: "Claude API / Anthropic SDK", level: 72, category: "AI" },
  { name: "GitHub Copilot / OpenCode", level: 78, category: "AI" },
  { name: "Entra ID / MSAL / OAuth 2.0", level: 72, category: "security" },
  { name: "MFA / Fortinet NSE 4", level: 78, category: "security" },
  { name: "Fortinet NSE 4 / FortiOS", level: 78, category: "security" },
  { name: "VPN / Cisco Networking", level: 68, category: "security" },
  { name: "Playwright / Jira Xray", level: 76, category: "testing" },
  { name: "Artillery / JMeter", level: 65, category: "testing" },
  { name: "TDD / BDD / Gherkin", level: 72, category: "testing" },
  { name: "Unit & integration testing", level: 74, category: "testing" },
];

const categoryKeys = ["all", "frontend", "backend", "Programming Languages", "databases", "devops", "AI", "security", "testing"];

export const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const { t } = useLanguage();

  const categoryTranslations = {
    all: t.skills.all,
    frontend: t.skills.frontend,
    backend: t.skills.backend,
    "Programming Languages": t.skills.programmingLanguages,
    databases: t.skills.databases,
    devops: t.skills.devops,
    AI: t.skills.ai,
    security: t.skills.security,
    testing: t.skills.testing,
  };

  const filteredSkills = skills.filter(
    (skill) => activeCategory === "all" || skill.category === activeCategory
  );

  return (
    <section id="skills" className="py-24 px-4 relative bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          {t.skills.title1} <span className="text-primary">{t.skills.title2}</span>
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categoryKeys.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-5 py-2 rounded-full transition-colors duration-300 capitalize",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary"
              )}
            >
              {categoryTranslations[category]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSkills.map((skill, key) => (
            <div
              key={key}
              className="bg-card p-6 rounded-lg shadow-xs card-hover"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-lg">{skill.name}</h3>
                <span className="text-sm text-muted-foreground">{skill.level}%</span>
              </div>
              <div className="w-full bg-secondary/50 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-primary h-2 rounded-full origin-left animate-[grow_1.5s_ease-out]"
                  style={{ width: skill.level + "%" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
