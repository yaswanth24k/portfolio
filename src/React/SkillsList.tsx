import { useState } from "react";

const groups = [
  { title: "Backend Development", icon: "01", items: ["Spring Boot", "Spring MVC", "Spring Data JPA", "Spring Security", "REST APIs", "Microservices", "API Gateway", "JWT", "BCrypt", "Role-based access control (RBAC)"] },
  { title: "Programming and Databases", icon: "02", items: ["Java", "C++", "Python", "SQL", "MySQL", "PostgreSQL"] },
  { title: "Architecture and Tools", icon: "03", items: ["Apache Kafka", "Redis", "Docker", "Docker Compose", "Maven", "Git", "GitHub", "Postman", "IntelliJ IDEA"] },
  { title: "Certifications", icon: "04", items: ["JPMorgan Chase Software Engineering Virtual Experience — Forage", "HackerRank Software Engineer Intern", "HackerRank Java (Basic)"] },
];

export default function SkillsList() {
  const [openItem, setOpenItem] = useState<string | null>(null);
  return (
    <section className="w-full text-left pt-3 md:pt-9" aria-labelledby="background-title">
      <h2 id="background-title" className="text-[var(--white)] text-3xl md:text-4xl font-semibold mb-5">Skills &amp; Background</h2>
      <div className="space-y-3">
        {groups.map(({ title, icon, items }) => {
          const isOpen = openItem === title;
          const panelId = `background-${icon}`;
          return (
            <article key={title} className="w-full md:max-w-[440px] bg-[#1414149c] rounded-2xl border border-[var(--white-icon-tr)] overflow-hidden transition-colors hover:border-[#a476ff55]">
              <h3>
                <button type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenItem(isOpen ? null : title)} className="flex w-full items-center gap-3 p-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--sec)]">
                  <span className="text-xs font-semibold tracking-widest text-[var(--sec)]">{icon}</span>
                  <span className="flex-1 text-base sm:text-lg text-[var(--white)]">{title}</span>
                  <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-5 shrink-0 text-[var(--white-icon)] transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} fill="currentColor"><path d="m12 15.4-6-6 1.4-1.4 4.6 4.6 4.6-4.6L18 9.4z" /></svg>
                </button>
              </h3>
              <div id={panelId} hidden={!isOpen} className="px-4 pb-4">
                <ul className="space-y-2 border-t border-[var(--white-icon-tr)] pt-3 text-sm leading-relaxed text-[var(--white-icon)]">
                  {items.map((item) => <li key={item} className="flex gap-2"><span className="text-[var(--sec)]" aria-hidden="true">•</span><span>{item}</span></li>)}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
