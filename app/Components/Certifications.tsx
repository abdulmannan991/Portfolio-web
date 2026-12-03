import useScrollAnimation from "../Components/animation";

interface CertificationItem {
  title: string;
  issuerOrDetail: string;
  type: "Achievement" | "Certification";
}

// TODO: Optional — add credential / verification URLs if you want clickable certificate links
const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "NASA Hackathon Certificate",
    issuerOrDetail: "\"Flame in Freefall\" Challenge — Team Qubit",
    type: "Achievement",
  },
  {
    title: "AI Sekho Karachi Regional Finalist",
    issuerOrDetail: "Google Developer Groups (GDG)",
    type: "Achievement",
  },
  {
    title: "Flutter Mobile App Certification",
    issuerOrDetail: "Cross-Platform Mobile Application Development",
    type: "Certification",
  },
  {
    title: "Claude MCP Server Certification",
    issuerOrDetail: "Model Context Protocol (MCP) Server Development",
    type: "Certification",
  },
];

export default function Certifications() {
  const hasAnimated = useScrollAnimation("Certifications-section");

  return (
    <div>
      <h1
        id="Certifications"
        className="mb-4 mt-10 text-white font-serif -tracking-tight text-2xl font-bold md:text-4xl w-auto flex justify-center text-center px-4"
      >
        Achievements &amp; Certifications
      </h1>

      <div
        id="Certifications-section"
        className={`transition-all duration-700 ease-in-out transform ${
          hasAnimated
            ? "scale-100 translate-y-0 opacity-100"
            : "scale-90 translate-y-10 opacity-0"
        }`}
      >
        <div className="max-w-5xl mx-auto px-6 mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {CERTIFICATIONS.map((item) => (
            <div
              key={item.title}
              className="bg-gray-800 border-2 border-gray-800 hover:border-teal-300 rounded-lg p-6 transition-all duration-500 hover:scale-[1.02]"
            >
              <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded bg-slate-900 text-teal-300 border border-teal-300/40 mb-3">
                {item.type}
              </span>
              <h2 className="text-white font-serif font-bold text-lg sm:text-xl mb-1">
                {item.title}
              </h2>
              <p className="text-xs sm:text-sm text-gray-300">
                {item.issuerOrDetail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
