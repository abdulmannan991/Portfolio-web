import useScrollAnimation from "../Components/animation";

interface ProjectItem {
  title: string;
  subtitle?: string;
  badge?: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  todoLink?: string;
}

const PROJECTS: ProjectItem[] = [
  {
    title: "FlameLedger",
    badge: "NASA Hackathon Certificate",
    description:
      "Built with Team Qubit for the NASA \"Flame in Freefall\" hackathon challenge, earning an official NASA hackathon certificate. Shipped as a live web platform with an open-source codebase.",
    // TODO: Replace "TODO: Confirm Stack" if you want specific framework tags listed for FlameLedger
    stack: ["NASA Flame in Freefall", "Team Qubit", "Web Application"],
    liveUrl: "https://flameledger.agenticerastudio.tech",
    githubUrl: "https://github.com/Muhammad-Hassan12/FlameLedger",
  },
  {
    title: "AgenticFlow",
    subtitle: "Final Year Project",
    badge: "In development",
    description:
      "Multi-agent pipeline (Parser, Validation, and FBR agents) that converts Purchase and Sales Orders into validated sales invoices and submits them to Pakistan's FBR Digital Invoicing sandbox, using a local Qwen vision-language model and human approval gates.",
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Ollama", "Qwen VLM", "Multi-Agent"],
  },
  {
    title: "Techintax FBR POS & Digital Invoicing System",
    description:
      "POS and digital invoicing system submitting invoices directly to FBR/PRAL with DI customer management, a validate-then-submit workflow, logs, and cascading HS code, tax, and SRO lookups. Supports mock, sandbox, and production modes and generates QR-coded A4 PDF invoices.",
    stack: ["Flutter Web", "FastAPI", "async SQLAlchemy", "PostgreSQL", "FBR / PRAL"],
  },
  {
    title: "AgenticEra Platform",
    description:
      "Company website and AI chatbot for AgenticEra Systems with a multi-model API fallback pipeline and technical SEO optimization. Runs a Next.js frontend on Vercel connected to a FastAPI and Gemini backend on Hugging Face Spaces.",
    stack: ["Next.js", "FastAPI", "Gemini API", "Vercel", "Hugging Face Spaces"],
    liveUrl: "https://agenticera.dev",
  },
  {
    title: "iStitch Smart Merchant Platform",
    // TODO: Confirm if you want to publicly name the Canadian embroidery studio client
    description:
      "WhatsApp Business AI chatbot and CRM dashboard built for a Canadian embroidery studio to automate customer conversations and order management. Powered by LangGraph, Gemini, FastAPI, and the Meta Cloud API on a VDS behind Cloudflare Tunnel.",
    stack: ["LangGraph", "Gemini API", "FastAPI", "Meta Cloud API", "Cloudflare Tunnel", "VDS"],
  },
  {
    title: "Darbar / AI Service Orchestrator",
    subtitle: "AI Sekho Challenge 2",
    description:
      "Multi-agent system featuring a central Supervisor Orchestrator built for Pakistan's informal service economy during AI Sekho Challenge 2. Connects a cross-platform Flutter app with Django, Supabase, OpenAI Agents SDK, and Gemini.",
    stack: ["Flutter", "Django", "Supabase", "OpenAI Agents SDK", "Gemini API"],
  },
  {
    title: "DocAI FBR Tax Return Processor",
    description:
      "Document-processing tool that extracts structured tax return fields from uploaded documents for Pakistan FBR workflows. Pairs a Flutter frontend with a FastAPI backend running a local Qwen model for private extraction.",
    stack: ["Flutter", "FastAPI", "Local Qwen Model"],
  },
  {
    title: "Internal Sales Chatbot",
    description:
      "Password-gated internal sales assistant delivering real-time streaming responses for team inquiries. Built with a Next.js frontend backed by FastAPI and the Gemini API.",
    stack: ["Next.js", "FastAPI", "Gemini API", "Streaming"],
  },
  {
    title: "Kaggle \"Ustaad\"",
    description:
      "CV-scoring tool built on Kaggle to evaluate resumes and provide structured scoring feedback.",
    stack: ["Kaggle", "Python", "CV Scoring"],
    // TODO: Fill in public Kaggle notebook / app URL for Ustaad
    todoLink: "TODO: Add Kaggle link",
  },
];

export default function Projects() {
  const hasAnimated = useScrollAnimation("Project-section");

  return (
    <div>
      <div>
        <h1
          id="Projects"
          className="mb-4 mt-10 text-white font-serif -tracking-tight text-2xl font-bold md:text-4xl w-auto flex justify-center"
        >
          Projects
        </h1>
      </div>

      <div
        id="Project-section"
        className={`transition-all duration-700 ease-in-out transform ${
          hasAnimated
            ? "scale-100 translate-y-0 opacity-100"
            : "scale-90 translate-y-10 opacity-0"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <div
              key={project.title}
              className="bg-gray-800 border-2 border-gray-800 hover:border-teal-300 rounded-lg p-6 flex flex-col justify-between transition-all duration-500 hover:scale-[1.03]"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <h2 className="text-white font-serif -tracking-tight text-xl font-bold">
                    {project.title}
                  </h2>
                  {project.badge && (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded bg-slate-900 text-teal-300 border border-teal-300/50">
                      {project.badge}
                    </span>
                  )}
                </div>

                {project.subtitle && (
                  <p className="text-xs text-teal-300 font-medium mb-2">
                    {project.subtitle}
                  </p>
                )}

                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed mt-2">
                  {project.description}
                </p>
              </div>

              <div className="mt-5">
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-slate-900 text-teal-300/90 px-2.5 py-1 rounded border border-teal-300/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {(project.liveUrl || project.githubUrl || project.todoLink) && (
                  <div className="flex flex-wrap gap-3 pt-2 border-t border-gray-700">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-1.5 bg-slate-900 text-white text-xs sm:text-sm font-semibold rounded-md border border-teal-300/40 transition-all duration-300 hover:bg-teal-300 hover:text-black hover:scale-105"
                      >
                        Live Site
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-1.5 bg-slate-900 text-white text-xs sm:text-sm font-semibold rounded-md border border-teal-300/40 transition-all duration-300 hover:bg-teal-300 hover:text-black hover:scale-105"
                      >
                        GitHub
                      </a>
                    )}
                    {project.todoLink && (
                      <span className="px-3 py-1.5 bg-slate-900/70 text-gray-400 text-xs rounded-md border border-dashed border-gray-600">
                        {project.todoLink}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
