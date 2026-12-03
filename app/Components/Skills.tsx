import useScrollAnimation from "../Components/animation";

interface SkillGroup {
  category: string;
  skills: string[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "AI / Agents",
    skills: [
      "LangGraph",
      "Multi-Agent Pipelines",
      "OpenAI Agents SDK",
      "Gemini API",
      "MCP Servers",
      "RAG with Qdrant",
      "Local LLMs (Ollama)",
      "Privacy-First AI (Microsoft Presidio PII Redaction)",
      "Local sentence-transformers Embeddings",
    ],
  },
  {
    category: "Backend",
    skills: [
      "Python",
      "FastAPI",
      "async SQLAlchemy",
      "Django",
      "PostgreSQL",
      "Supabase",
    ],
  },
  {
    category: "Frontend / Mobile",
    skills: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Flutter (Mobile & Web)",
    ],
  },
  {
    category: "ERP / Business Systems",
    skills: [
      "Frappe / ERPNext",
      "Custom DocTypes",
      "POS Systems",
      "Pakistan FBR Digital Invoicing Integration",
    ],
  },
  {
    category: "DevOps",
    skills: [
      "Vercel",
      "Hugging Face Spaces",
      "VPS Deployment (DigitalOcean, Contabo)",
      "Cloudflare Tunnel",
      "Linux Server Administration",
    ],
  },
];

export default function Skills() {
  const hasAnimated = useScrollAnimation("skills-section");

  return (
    <div>
      <h1
        id="Skills"
        className="mb-4 text-white font-serif -tracking-tight text-2xl font-bold md:text-4xl w-auto flex justify-center"
      >
        Skills
      </h1>
      <div
        id="skills-section"
        className={`transition-all duration-700 ease-in-out transform ${
          hasAnimated
            ? "scale-100 translate-y-0 opacity-100"
            : "scale-90 translate-y-10 opacity-0"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="bg-gray-800 border-2 border-gray-800 hover:border-teal-300 rounded-lg p-6 transition-all duration-500 hover:scale-[1.02]"
            >
              <h2 className="text-teal-300 font-serif font-bold text-xl mb-4">
                {group.category}
              </h2>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-slate-900 text-white text-xs sm:text-sm px-3 py-1.5 rounded-md border border-teal-300/30 hover:border-teal-300 hover:text-teal-300 transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
