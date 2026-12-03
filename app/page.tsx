"use client"
import Image from "next/image";
import Typewriter from 'typewriter-effect';
import Skills from "./Components/Skills";
import Experience from "./Components/Experience";
import Services from "./Components/Services";
import Projects from "./Components/Projects";
import Certifications from "./Components/Certifications";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";


export default function Home() {
  const Linkdein = ()=>{
    window.open("https://www.linkedin.com/in/abdul-mannan-47b274293/","_blank","noopener,noreferrer");
    }
    
    const Github = ()=>{
      window.open("https://github.com/abdulmannan991","_blank","noopener,noreferrer");
      }

      const Gmail = ()=>{
        window.open("mailto:mannanfazlani77@gmail.com","_blank","noopener,noreferrer");
        }

        const Insta = ()=>{
          window.open("https://www.instagram.com/abdul__.mannan?igsh=MTBtM3djaXl6enc0Mg==","_blank","noopener,noreferrer");
          }
  return (
    <div className=" "> 

      <div className=" p-4  pt-12  flex justify-center md:hidden">

      <Image className="bg-cover rounded-full  w-52 h-52  border-4 border-transparent hover:border-teal-300 
      transition-all duration-300  " src="/mee.jpg" alt={"profile"} width={52} height={52}   unoptimized  />
      </div>

      <div className="flex flex-col items-center p-8 w-full md:flex-row md:items-start mt-14">
        <div className="flex-1 md:mr-4">
          <p id="Home" className="text-sm md:text-base text-teal-300 md:mr-4 mb-2">
            Karachi, Pakistan · Founder &amp; Lead AI Engineer @{" "}
            <a
              href="https://agenticera.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:text-white transition-all duration-300"
            >
              AgenticEra Systems
            </a>
          </p>
          <h1 className="font-semibold w-full text-2xl md:text-3xl hover:text-teal-300 transition-all duration-300">
            Hi, I&rsquo;m Mannan — Full-Stack Agentic AI Developer
          </h1>

          <div className="mt-2">
            <h2 className="flex flex-wrap gap-2 w-full text-base md:text-lg">
              <span className="text-white">Building</span>
              <span className="text-teal-300 font-medium">
                <Typewriter
                  options={{
                    strings: [
                      "Multi-Agent AI Pipelines",
                      "ERP & POS Systems",
                      "FBR Digital Invoicing",
                      "Full-Stack Web & Flutter Apps",
                    ],
                    autoStart: true,
                    loop: true,
                  }}
                />
              </span>
            </h2>
            <p className="text-sm md:text-base text-gray-300 mt-2 max-w-3xl">
              I build production AI agents, workflow automation, and ERP/POS software that run real business operations.
            </p>
          </div>
          <h4 className="text-xs pt-4 text-teal-300 max-w-4xl md:text-sm ml-2">About Me:</h4>
          <div className="text-xs max-w-4xl text-white p-2 ">
            <p className="text-sm md:text-sm lg:text-base leading-relaxed">
              I&rsquo;m Mannan, a Full-Stack Agentic AI Developer and Computer Science student at Ziauddin University in Karachi (graduating June 2027). I founded AgenticEra Systems, where my team and I build multi-agent workflows, RAG pipelines, and custom AI chatbots for businesses. Alongside running my agency, I work at Techintax building ERPNext modules, Flutter apps, POS software, and direct integrations with Pakistan&rsquo;s FBR Digital Invoicing system. I care about shipping software that handles real operational work—whether that&rsquo;s running local vision-language models for tax and invoice processing, deploying privacy-first agents with PII redaction, or competing in hackathons like NASA&rsquo;s Flame in Freefall challenge and Google Developer Groups&rsquo; AI Sekho regional finals.
            </p>
          </div>
        </div>

        <div className="md:flex-shrink-0 ">
          <Image 
            className="hidden md:block bg-cover rounded-full w-80 h-80 border-4 border-transparent hover:border-teal-300 transition-all duration-300"
            src="/mee.jpg" 
            alt={"profile"} 
            width={80} 
            height={80} 
            unoptimized 
          />
        </div>
      </div>

      <div className="flex space-x-4 mb-8 ml-10 md:-mt-10">
      
      <button onClick={Linkdein} className="flex items-center justify-center w-12 h-12  border-2 border-teal-300 rounded-full hover:bg-teal-300 transition-all duration-300">
  <img src="/linkedin.png" alt="linkdein" className="h-6 w-6"/>
</button>

<button onClick={Github} className="flex items-center justify-center w-12 h-12  border-2 border-teal-300 rounded-full hover:bg-teal-300 transition-all duration-300">
  <img src="/github.png" alt="github" className="h-6 w-6"/>
</button>


<button onClick={Gmail} className= "flex items-center justify-center w-12 h-12  border-2 border-teal-300 rounded-full hover:bg-teal-300 transition-all duration-300">
  <img src="/email.png" alt="mail"  className="h-6 w-6"/>
</button>


<button  onClick={Insta} className="flex items-center justify-center w-12 h-12  border-2 border-teal-300 rounded-full hover:bg-teal-300 transition-all duration-300">
  <img src="/instagram.png" alt="insta" className="h-6 w-6 "  />
</button>

      </div>

      <div className="flex flex-col sm:flex-row flex-wrap space-y-4 sm:space-y-0 sm:space-x-4 sm:ml-8 mb-6 p-4">
        {/* TODO: Replace public/my-cv.pdf with updated resume including AgenticEra Systems and NASA FlameLedger */}
        <a
          href="/my-cv.pdf"
          download="Abdul_Mannan_Fazlani_CV.pdf"
          className="px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base text-white bg-gray-800 rounded-md transition-all duration-300 hover:bg-teal-300 hover:text-black hover:scale-105 w-44 sm:w-auto text-center"
        >
          Download CV
        </a>

        <a
          href="https://agenticera.dev"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base text-white bg-gray-800 border border-teal-300/40 rounded-md transition-all duration-300 hover:bg-teal-300 hover:text-black hover:scale-105 w-44 sm:w-auto text-center"
        >
          AgenticEra.dev
        </a>

        <a
          href="#Projectss"
          id="Contact"
          className="px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base text-white bg-gray-800 rounded-md transition-all duration-300 hover:bg-teal-300 hover:text-black hover:scale-105 w-44 sm:w-auto text-center"
        >
          Contact
        </a>
      </div>



      <Skills />
      <Experience />
      <br />
      <br />
      <Services />
      <Projects />
      <Certifications />
      <Contact />
      <Footer />
      </div>
  );
}
// Completed
