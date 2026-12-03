import useScrollAnimation from "../Components/animation";

interface ExperienceItem {
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  bullets: string[];
}

const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    role: "Founder & Lead AI Engineer",
    company: "AgenticEra Systems",
    companyUrl: "https://agenticera.dev",
    location: "Karachi, Pakistan",
    // TODO: Replace with exact start date for AgenticEra Systems
    period: "TODO: Start Date – Present",
    bullets: [
      "Architecting and shipping custom AI chatbots, multi-agent workflow automation, and full-stack business software for clients at an Agentic AI development studio.",
      "Collaborating with team members Hassan (AI Engineer), Muhammad Owais (AI Automation Engineer), and Abdul Bari (Digital Marketer).",
    ],
  },
  {
    role: "Full-Stack / ERP Developer",
    company: "Techintax",
    location: "Karachi, Pakistan",
    // TODO: Replace with exact start date for Techintax (e.g., April 2026 – Present)
    period: "TODO: Start Date – Present",
    bullets: [
      "Developing and maintaining Frappe/ERPNext modules, custom DocTypes, and POS systems.",
      "Building cross-platform Flutter applications (mobile and web) and Pakistan FBR Digital Invoicing integrations.",
      "Managing Linux server administration and production deployments.",
    ],
  },
];

export default function Experience() {
  const hasAnimated = useScrollAnimation("Experience-section");

  return (
    <div>
      <h1
        id="Experience"
        className="mb-4 mt-10 text-white font-serif -tracking-tight text-2xl font-bold md:text-4xl w-auto flex justify-center"
      >
        Experience &amp; Education
      </h1>

      <div
        id="Experience-section"
        className={`transition-all duration-700 ease-in-out transform ${
          hasAnimated
            ? "scale-100 translate-y-0 opacity-100"
            : "scale-90 translate-y-10 opacity-0"
        }`}
      >
        <div className="max-w-5xl mx-auto px-6 mt-8 space-y-6">
          {EXPERIENCE_ITEMS.map((item) => (
            <div
              key={`${item.role}-${item.company}`}
              className="bg-gray-800 border-2 border-gray-800 hover:border-teal-300 rounded-lg p-6 transition-all duration-500"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                <div>
                  <h2 className="text-white font-serif font-bold text-xl">
                    {item.role} —{" "}
                    {item.companyUrl ? (
                      <a
                        href={item.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-300 hover:underline underline-offset-4"
                      >
                        {item.company}
                      </a>
                    ) : (
                      <span className="text-teal-300">{item.company}</span>
                    )}
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-400">
                    {item.location}
                  </p>
                </div>
                <span className="text-xs font-medium px-3 py-1 rounded bg-slate-900 text-teal-300 border border-teal-300/30 self-start sm:self-center">
                  {item.period}
                </span>
              </div>

              <ul className="list-disc list-inside space-y-2 text-xs sm:text-sm text-gray-200 leading-relaxed">
                {item.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}

          {/* Education Card */}
          <div className="bg-gray-800 border-2 border-gray-800 hover:border-teal-300 rounded-lg p-6 transition-all duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <p className="text-xs uppercase tracking-wider text-teal-300 font-semibold mb-1">
                  Education
                </p>
                <h2 className="text-white font-serif font-bold text-xl">
                  Bachelor of Science in Computer Science (BSCS)
                </h2>
                <p className="text-xs sm:text-sm text-gray-300 mt-1">
                  Ziauddin University · Karachi, Pakistan
                </p>
              </div>
              <span className="text-xs font-medium px-3 py-1 rounded bg-slate-900 text-teal-300 border border-teal-300/30 self-start sm:self-center">
                Expected June 2027
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
