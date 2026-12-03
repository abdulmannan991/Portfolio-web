

import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./Components/Navbar";
// import { Roboto } from 'next/font/google';

// const roboto = Roboto({
//   subsets: ['latin'],
//   weight: ['400', '700'],
// });



export const metadata: Metadata = {
  title: "Mannan | Full-Stack Agentic AI Developer & Founder @ AgenticEra Systems",
  description:
    "Portfolio of Abdul Mannan Fazlani (Mannan) — Full-Stack Agentic AI Developer in Karachi, Pakistan. Founder & Lead AI Engineer at AgenticEra Systems and Full-Stack / ERP Developer at Techintax, building AI agents, multi-agent automation, and ERP/POS systems.",
  keywords: [
    "Abdul Mannan Fazlani",
    "Mannan",
    "Full-Stack Agentic AI Developer",
    "AgenticEra Systems",
    "LangGraph",
    "OpenAI Agents SDK",
    "FastAPI",
    "Next.js",
    "Flutter",
    "Frappe ERPNext",
    "Pakistan FBR Digital Invoicing",
    "Karachi Pakistan",
  ],
  authors: [{ name: "Abdul Mannan Fazlani", url: "https://agenticera.dev" }],
  openGraph: {
    title: "Mannan | Full-Stack Agentic AI Developer & Founder @ AgenticEra Systems",
    description:
      "Full-Stack Agentic AI Developer in Karachi building multi-agent AI pipelines, automation, ERP/POS modules, and Pakistan FBR Digital Invoicing systems.",
    url: "https://agenticera.dev",
    siteName: "Mannan — Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mannan | Full-Stack Agentic AI Developer",
    description:
      "Founder & Lead AI Engineer @ AgenticEra Systems · Full-Stack / ERP Developer @ Techintax · Building AI agents, automation, and ERP/POS systems.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
   <body className="bg-slate-900 text-white overflow-x-clip">
        
     <Navbar/>
        <br />
        {children}
    


      </body>
    </html>
  );
}
