import useScrollAnimation from "../Components/animation";

export default function Services() {
  const hasAnimated = useScrollAnimation("Services-section");

  return (
    <div>
      <h1
        id="Services"
        className="mb-4 text-white font-serif -tracking-tight text-2xl font-bold md:text-4xl w-auto flex justify-center"
      >
        Services
      </h1>

      <div
        id="Services-section"
        className={`transition-all duration-700 ease-in-out transform ${
          hasAnimated
            ? "scale-100 translate-y-0 opacity-100"
            : "scale-90 translate-y-10 opacity-0"
        }`}
      >
        <div className="flex flex-wrap lg:flex-row lg:justify-between justify-center space-x-4">
          <div className="flex flex-wrap lg:flex-row lg:justify-between justify-center space-x-4">
            <div className="relative lg:w-96 bg-gray-800 w-64 rounded-lg lg:mb-64 lg:p-6 lg:ml-24 mb-6 p-4 flex flex-col hover:bg-teal-300 transition-all hover:scale-110 duration-700 group">
              <div className="absolute top-1/2 right-[-100px] h-[2px] bg-teal-300 w-0 lg:group-hover:w-[100px] transition-all duration-700 transform -translate-y-1/2">
                <div className="absolute h-4 w-4 bg-teal-300 rounded-full top-1/2 right-[-8px] opacity-0 lg:group-hover:opacity-100 transition-all duration-700 transform -translate-y-1/2"></div>
              </div>
              <h2 className="flex justify-center mb-4 text-white font-serif -tracking-tight text-xl font-bold md:text-3xl text-center sm:text-left group-hover:text-black">
                Agentic AI &amp; Automation
              </h2>
              <p className="lg:text-base text-xs text-white leading-relaxed group-hover:text-black">
                Multi-agent workflows, custom business chatbots, and RAG pipelines built with LangGraph, OpenAI Agents SDK, Gemini, MCP servers, and Qdrant—including local Ollama models and privacy-first PII redaction with Microsoft Presidio.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap lg:flex-row lg:justify-between justify-center space-x-4">
            <div className="relative bg-gray-800 w-64 lg:w-96 lg:mt-64 lg:mr-48 rounded-lg mb-6 p-4 lg:p-6 flex flex-col hover:bg-teal-300 transition-all hover:scale-110 duration-700 group">
              <div className="absolute top-1/2 left-[-100px] h-[2px] bg-teal-300 w-0 lg:group-hover:w-[100px] transition-all duration-700 transform -translate-y-1/2">
                <div className="absolute h-4 w-4 bg-teal-300 rounded-full top-1/2 left-[-8px] opacity-0 lg:group-hover:opacity-100 transition-all duration-700 transform -translate-y-1/2"></div>
              </div>
              <h2 className="md:text-3xl flex justify-center mb-4 text-white font-serif -tracking-tight text-xl font-bold text-center sm:text-left group-hover:text-black">
                ERP, POS &amp; FBR Systems
              </h2>
              <p className="lg:text-base text-xs text-white leading-relaxed group-hover:text-black">
                Frappe/ERPNext customization, custom DocTypes, and retail POS systems integrated directly with Pakistan&rsquo;s FBR Digital Invoicing APIs—complete with tax and HS/SRO lookups, validation flows, and QR-coded A4 PDF invoices.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap lg:flex-row lg:justify-between justify-center space-x-4">
          <div className="relative lg:w-96 bg-gray-800 w-64 rounded-lg lg:mb-64 lg:p-6 lg:ml-24 mb-6 p-4 flex flex-col hover:bg-teal-300 transition-all hover:scale-110 duration-700 group">
            <div className="absolute top-1/2 right-[-100px] h-[2px] bg-teal-300 w-0 lg:group-hover:w-[100px] transition-all duration-700 transform -translate-y-1/2">
              <div className="absolute h-4 w-4 bg-teal-300 rounded-full top-1/2 right-[-8px] opacity-0 lg:group-hover:opacity-100 transition-all duration-700 transform -translate-y-1/2"></div>
            </div>
            <h2 className="flex justify-center mb-4 text-white font-serif -tracking-tight text-xl font-bold md:text-3xl text-center sm:text-left group-hover:text-black">
              Full-Stack Web Platforms
            </h2>
            <p className="lg:text-base text-xs text-white leading-relaxed group-hover:text-black">
              Production web applications, CRM dashboards, and backend APIs built with Next.js, TypeScript, Tailwind CSS, FastAPI, Django, PostgreSQL, and Supabase—deployed across Vercel, Hugging Face Spaces, and Linux VPS servers.
            </p>
          </div>

          <div className="flex flex-wrap lg:flex-row lg:justify-between justify-center space-x-4">
            <div className="relative lg:w-96 bg-gray-800 w-64 lg:mt-56 lg:mr-48 rounded-lg mb-6 p-4 lg:p-6 flex flex-col hover:bg-teal-300 transition-all hover:scale-110 duration-700 group">
              <div className="absolute top-1/2 left-[-100px] h-[2px] bg-teal-300 w-0 lg:group-hover:w-[100px] transition-all duration-700 transform -translate-y-1/2">
                <div className="absolute h-4 w-4 bg-teal-300 rounded-full top-1/2 left-[-8px] opacity-0 lg:group-hover:opacity-100 transition-all duration-700 transform -translate-y-1/2"></div>
              </div>
              <h2 className="flex justify-center mb-4 text-white font-serif -tracking-tight text-xl font-bold md:text-3xl text-center sm:text-left group-hover:text-black">
                Flutter Mobile &amp; Web
              </h2>
              <p className="text-xs lg:text-base text-white leading-relaxed group-hover:text-black">
                Cross-platform mobile and web applications built in Flutter from a single codebase, connected to FastAPI/Django backends, POS workflows, and AI document-processing pipelines across Android, iOS, and browsers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
