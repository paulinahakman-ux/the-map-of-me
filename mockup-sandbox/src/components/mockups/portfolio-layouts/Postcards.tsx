import React, { useEffect } from 'react';
import './_group.css';
import { Mail, Linkedin, MapPin, ExternalLink, Calendar, BookOpen, Briefcase, ChevronRight } from 'lucide-react';

export default function Postcards() {
  // Add some random rotation to elements for the "scrapbook" feel
  return (
    <div className="min-h-screen bg-[#faf8f3] text-[#0f2744] font-['Inter'] overflow-x-hidden relative selection:bg-[#1e4d8c] selection:text-white pb-24">
      
      {/* Texture overlay */}
      <div 
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.03]"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      ></div>

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-40 p-6 flex justify-between items-start pointer-events-none">
        <div className="bg-white px-4 py-2 shadow-md border border-[#d6d3d1] -rotate-2 pointer-events-auto shadow-black/5">
          <span className="font-['Playfair_Display'] font-bold text-xl tracking-wider">P.H.</span>
        </div>
        
        <div className="flex gap-4">
          {['About', 'Experience', 'Work', 'Contact'].map((item, i) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`bg-white px-3 py-1 text-sm shadow-sm border border-[#d6d3d1] hover:text-[#1e4d8c] transition-colors pointer-events-auto font-medium ${i % 2 === 0 ? 'rotate-3' : '-rotate-2'} hover:rotate-0 shadow-black/5`}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-32 relative">
        
        {/* HERO SECTION */}
        <section id="about" className="min-h-[80vh] flex flex-col md:flex-row items-center gap-12 relative mb-32">
          
          <div className="w-full md:w-1/2 z-10 relative">
            {/* Subtle tape piece */}
            <div className="absolute -top-4 left-1/4 w-16 h-4 bg-white/60 backdrop-blur-sm -rotate-3 shadow-sm border border-white/20 z-20"></div>
            
            <h1 className="font-['Playfair_Display'] text-6xl md:text-8xl font-bold leading-none mb-6 text-[#0f2744]">
              Paulina<br />Hakman
            </h1>
            <h2 className="text-xl md:text-2xl text-[#1e4d8c] font-medium mb-8 max-w-md">
              Psychology student at Leiden University, transitioning into UX/UI & Marketing.
            </h2>
            <p className="text-lg leading-relaxed mb-10 max-w-lg text-[#0f2744]/80">
              I believe the best designs come from deeply understanding human behavior. I'm blending my background in psychology with my passion for creating intuitive, beautiful digital experiences.
            </p>
            
            <div className="flex gap-4">
              <button className="bg-[#0f2744] text-white px-6 py-3 font-medium text-sm flex items-center gap-2 hover:bg-[#1e4d8c] transition-colors shadow-lg shadow-black/10 border-2 border-transparent relative group">
                {/* Stamp edge effect */}
                <div className="absolute inset-0 border-2 border-white border-dashed opacity-30 pointer-events-none"></div>
                View Projects
              </button>
              <button className="bg-white text-[#0f2744] px-6 py-3 font-medium text-sm flex items-center gap-2 hover:bg-[#faf8f3] transition-colors shadow-md border border-[#d6d3d1] shadow-black/5">
                Contact Me
              </button>
            </div>
          </div>

          <div className="w-full md:w-1/2 relative h-[500px]">
            {/* The Large Postcard */}
            <div className="absolute top-0 right-0 w-full md:w-[120%] h-full bg-white p-4 shadow-xl border border-[#d6d3d1] rotate-2 z-10 hover:rotate-1 transition-transform duration-500">
              {/* Image side */}
              <div className="w-full h-full relative overflow-hidden">
                <img 
                  src="/__mockup/images/busy-street.jpg" 
                  alt="Busy Street" 
                  className="w-full h-full object-cover mix-blend-multiply opacity-90"
                />
              </div>
              
              {/* Handwritten Note */}
              <div className="absolute -bottom-8 -left-4 bg-[#fef9c3] p-4 shadow-md -rotate-6 border border-yellow-200/50 w-48 z-20">
                <div className="absolute top-1 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-red-400/80 shadow-inner"></div>
                <p className="font-['Dancing_Script'] text-2xl text-[#0f2744] mt-2 text-center">
                  NYC, 2022–2024
                </p>
              </div>
            </div>
            
            {/* Background decorative elements */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#e5e5e5] rounded-full mix-blend-multiply opacity-50 blur-3xl"></div>
          </div>
        </section>


        {/* EDUCATION SECTION */}
        <section className="mb-40 relative">
          <div className="flex items-center gap-4 mb-16">
            <BookOpen className="w-8 h-8 text-[#1e4d8c]" />
            <h2 className="font-['Playfair_Display'] text-5xl font-bold">Education</h2>
          </div>

          <div className="relative">
            {/* Postcard container */}
            <div className="w-full max-w-4xl mx-auto bg-white shadow-xl flex flex-col md:flex-row border border-[#d6d3d1] -rotate-1 relative z-10">
              
              {/* Image side */}
              <div className="w-full md:w-1/2 h-[300px] md:h-auto p-3">
                <img 
                  src="/__mockup/images/ny-library.png" 
                  alt="NY Library" 
                  className="w-full h-full object-cover mix-blend-multiply grayscale-[20%]"
                />
              </div>
              
              {/* Divider */}
              <div className="hidden md:block w-px bg-[#d6d3d1] my-8 mx-2 border-r border-dashed"></div>
              
              {/* Address/Text side */}
              <div className="w-full md:w-1/2 p-8 flex flex-col justify-between relative bg-[#fdfdfc]">
                {/* Stamp space */}
                <div className="absolute top-6 right-6 w-16 h-20 border-2 border-[#d6d3d1] flex items-center justify-center p-1">
                  <div className="w-full h-full bg-[#e5e5e5] flex items-center justify-center">
                    <span className="text-[10px] text-gray-400">STAMP</span>
                  </div>
                </div>

                <div className="mt-4 pr-16">
                  <h3 className="font-['Playfair_Display'] text-2xl font-bold mb-1 text-[#0f2744]">Leiden University</h3>
                  <p className="text-[#1e4d8c] font-medium mb-4">BSc Psychology</p>
                  
                  <div className="space-y-3 mt-8 text-sm text-[#0f2744]/80">
                    <div className="border-b border-[#d6d3d1] pb-1">
                      <span className="font-medium mr-2 text-[#0f2744]">Focus:</span>
                      Cognitive Psychology, HCI
                    </div>
                    <div className="border-b border-[#d6d3d1] pb-1">
                      <span className="font-medium mr-2 text-[#0f2744]">Activities:</span>
                      Design Club Lead
                    </div>
                    <div className="border-b border-[#d6d3d1] pb-1">
                      <span className="font-medium mr-2 text-[#0f2744]">Expected:</span>
                      2025
                    </div>
                  </div>
                </div>
              </div>

              {/* Sticky Note */}
              <div className="absolute -top-6 -right-6 bg-[#fef9c3] p-4 shadow-lg rotate-6 border border-yellow-200/50 w-40 z-20">
                <p className="font-['Dancing_Script'] text-xl text-[#0f2744] text-center leading-tight">
                  Learning how people think!
                </p>
              </div>
            </div>

            {/* Other education items below loosely arranged */}
            <div className="mt-16 ml-0 md:ml-12 max-w-2xl">
              <div className="bg-white p-6 shadow-md border border-[#d6d3d1] rotate-1 relative mb-6 hover:rotate-0 transition-transform w-[90%]">
                <div className="absolute top-2 left-2 w-3 h-3 rounded-full bg-gray-300 shadow-inner"></div>
                <h3 className="font-['Playfair_Display'] text-xl font-bold mt-2">UX Design Certification</h3>
                <p className="text-[#1e4d8c] text-sm mb-2">Google Coursera • 2023</p>
                <p className="text-sm text-[#0f2744]/80">Foundations of UX design, wireframing, and user research methodologies.</p>
              </div>
              
              <div className="bg-white p-6 shadow-md border border-[#d6d3d1] -rotate-2 relative ml-auto w-[85%] hover:rotate-0 transition-transform">
                <div className="absolute top-2 left-2 w-3 h-3 rounded-full bg-gray-300 shadow-inner"></div>
                <h3 className="font-['Playfair_Display'] text-xl font-bold mt-2">Marketing Fundamentals</h3>
                <p className="text-[#1e4d8c] text-sm mb-2">HubSpot Academy • 2022</p>
                <p className="text-sm text-[#0f2744]/80">Inbound marketing strategies and content creation.</p>
              </div>
            </div>
          </div>
        </section>


        {/* EXPERIENCE SECTION */}
        <section id="experience" className="mb-40 relative">
          <div className="flex items-center gap-4 mb-16 justify-end">
            <h2 className="font-['Playfair_Display'] text-5xl font-bold">Experience</h2>
            <Briefcase className="w-8 h-8 text-[#1e4d8c]" />
          </div>

          <div className="flex flex-col md:flex-row-reverse gap-12 items-start">
            
            <div className="w-full md:w-1/2 relative">
              {/* Polaroid-style photo */}
              <div className="bg-white p-4 pb-16 shadow-xl border border-[#d6d3d1] rotate-3 relative z-10">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-red-600 shadow-sm border-2 border-red-800 flex items-center justify-center">
                   <div className="w-2 h-2 rounded-full bg-white/50"></div>
                </div>
                <img 
                  src="/__mockup/images/grand-central.png" 
                  alt="Grand Central" 
                  className="w-full h-auto object-cover mix-blend-multiply"
                />
                <p className="font-['Dancing_Script'] text-2xl text-center mt-6 text-[#0f2744] absolute bottom-4 left-0 right-0">
                  Always moving forward
                </p>
              </div>
            </div>

            <div className="w-full md:w-1/2 space-y-8 mt-12 md:mt-0">
              {/* "Filed Note Cards" */}
              
              <div className="bg-white shadow-md border border-[#d6d3d1] overflow-hidden -rotate-1 hover:rotate-0 transition-transform group">
                <div className="bg-[#0f2744] text-white py-2 px-4 flex justify-between items-center text-sm">
                  <span className="font-medium tracking-wider text-xs uppercase">File: Internships</span>
                  <span className="opacity-80">2023 - Present</span>
                </div>
                <div className="p-6">
                  <h3 className="font-['Playfair_Display'] text-2xl font-bold mb-1">Marketing Intern</h3>
                  <p className="text-[#1e4d8c] font-medium mb-4">TechStart Inc.</p>
                  <ul className="space-y-2 text-sm text-[#0f2744]/80">
                    <li className="flex gap-2 items-start">
                      <ChevronRight className="w-4 h-4 text-[#1e4d8c] shrink-0 mt-0.5" />
                      <span>Conducted user research to identify pain points in the onboarding flow.</span>
                    </li>
                    <li className="flex gap-2 items-start">
                      <ChevronRight className="w-4 h-4 text-[#1e4d8c] shrink-0 mt-0.5" />
                      <span>Redesigned email templates, increasing click-through rate by 15%.</span>
                    </li>
                    <li className="flex gap-2 items-start">
                      <ChevronRight className="w-4 h-4 text-[#1e4d8c] shrink-0 mt-0.5" />
                      <span>Assisted in organizing weekly webinars for over 500 attendees.</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-white shadow-md border border-[#d6d3d1] overflow-hidden rotate-2 hover:rotate-0 transition-transform group ml-4">
                <div className="bg-[#1e4d8c] text-white py-2 px-4 flex justify-between items-center text-sm">
                  <span className="font-medium tracking-wider text-xs uppercase">File: Freelance</span>
                  <span className="opacity-80">2022 - 2023</span>
                </div>
                <div className="p-6">
                  <h3 className="font-['Playfair_Display'] text-2xl font-bold mb-1">Freelance Designer</h3>
                  <p className="text-[#0f2744] font-medium mb-4">Various Clients</p>
                  <ul className="space-y-2 text-sm text-[#0f2744]/80">
                    <li className="flex gap-2 items-start">
                      <ChevronRight className="w-4 h-4 text-[#0f2744] shrink-0 mt-0.5" />
                      <span>Designed logos and brand identity for local small businesses.</span>
                    </li>
                    <li className="flex gap-2 items-start">
                      <ChevronRight className="w-4 h-4 text-[#0f2744] shrink-0 mt-0.5" />
                      <span>Created social media assets using Figma and Adobe Suite.</span>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </section>


        {/* SKILLS SECTION */}
        <section className="mb-40 relative">
          <div className="text-center mb-16">
            <h2 className="font-['Playfair_Display'] text-5xl font-bold inline-block relative">
              Skills & Tools
              <div className="absolute -bottom-4 left-0 w-full h-1 bg-[#1e4d8c]/20 rounded"></div>
            </h2>
          </div>

          <div className="flex flex-col md:flex-row gap-12 items-center">
            
            <div className="w-full md:w-2/3 flex flex-wrap gap-6 justify-center">
              {/* Sticky Notes for Skills */}
              
              <div className="bg-[#fef9c3] p-5 shadow-md w-40 h-40 flex flex-col items-center justify-center border border-yellow-200 rotate-3 relative hover:scale-105 transition-transform">
                 <div className="absolute top-2 right-4 w-4 h-2 bg-white/40 rotate-12"></div>
                 <h4 className="font-['Dancing_Script'] text-2xl font-bold mb-2">Design</h4>
                 <div className="text-sm text-center font-medium">Figma<br/>Adobe XD<br/>Photoshop<br/>Illustrator</div>
              </div>

              <div className="bg-blue-100 p-5 shadow-md w-40 h-40 flex flex-col items-center justify-center border border-blue-200 -rotate-2 relative hover:scale-105 transition-transform mt-8">
                 <div className="absolute top-2 left-4 w-4 h-2 bg-white/40 -rotate-12"></div>
                 <h4 className="font-['Dancing_Script'] text-2xl font-bold mb-2 text-[#1e4d8c]">Tech</h4>
                 <div className="text-sm text-center font-medium text-[#0f2744]">HTML & CSS<br/>Basic React<br/>Webflow<br/>Wordpress</div>
              </div>

              <div className="bg-white p-5 shadow-md w-40 h-40 flex flex-col items-center justify-center border border-gray-200 rotate-6 relative hover:scale-105 transition-transform">
                 <div className="absolute top-3 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-red-400"></div>
                 <h4 className="font-['Dancing_Script'] text-2xl font-bold mb-2">Soft Skills</h4>
                 <div className="text-sm text-center font-medium">User Research<br/>Empathy<br/>Copywriting<br/>Teamwork</div>
              </div>
              
              <div className="bg-[#fef9c3] p-5 shadow-md w-40 h-40 flex flex-col items-center justify-center border border-yellow-200 -rotate-6 relative hover:scale-105 transition-transform mt-4">
                 <h4 className="font-['Dancing_Script'] text-2xl font-bold mb-2">Languages</h4>
                 <div className="text-sm text-center font-medium">English (Native)<br/>Dutch (B2)<br/>French (A2)</div>
              </div>

            </div>

            <div className="w-full md:w-1/3">
               <div className="bg-white p-3 shadow-lg border border-[#d6d3d1] rotate-2 relative">
                 <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 w-8 h-8 flex items-center justify-center z-20">
                    <div className="w-3 h-3 bg-gray-300 rounded-full shadow-md border border-gray-400"></div>
                 </div>
                 <img 
                    src="/__mockup/images/lamp-post.jpg" 
                    alt="Lamp Post" 
                    className="w-full h-auto object-cover mix-blend-multiply opacity-80"
                  />
               </div>
            </div>

          </div>
        </section>


        {/* AMBITIONS SECTION */}
        <section className="mb-40 relative flex justify-center">
           
           <div className="relative max-w-4xl w-full">
             {/* Big faint background text */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-['Playfair_Display'] text-[8rem] md:text-[12rem] font-bold text-[#1e4d8c]/5 select-none pointer-events-none z-0 tracking-widest">
               REACHING
             </div>

             <div className="bg-white p-4 shadow-2xl border border-[#d6d3d1] -rotate-1 relative z-10 w-full">
                <img 
                  src="/__mockup/images/statue-of-liberty.jpg" 
                  alt="Statue of Liberty" 
                  className="w-full h-[400px] object-cover mix-blend-multiply mb-6 object-top"
                />
                
                <div className="max-w-2xl mx-auto text-center px-4 pb-8">
                  <h3 className="font-['Playfair_Display'] text-3xl font-bold mb-6">Where I'm Going</h3>
                  <p className="font-['Dancing_Script'] text-2xl leading-relaxed text-[#0f2744]/90">
                    "I want to build products that don't just work well, but feel good to use. 
                    I'm looking for a team that values research as much as aesthetics, and 
                    believes that the best design is invisible."
                  </p>
                </div>
             </div>
           </div>

        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="pb-32 relative">
          
          <div className="max-w-4xl mx-auto">
            
            {/* The Contact Postcard */}
            <div className="bg-[#fdfdfc] shadow-2xl flex flex-col md:flex-row border border-[#d6d3d1] rotate-1 relative z-10 overflow-hidden">
               
               {/* Image Side */}
               <div className="w-full md:w-[45%] h-[300px] md:h-auto relative">
                 <img 
                    src="/__mockup/images/central-park.png" 
                    alt="Central Park" 
                    className="w-full h-full object-cover mix-blend-multiply opacity-70"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#fdfdfc] md:to-transparent md:bg-gradient-to-t"></div>
               </div>

               {/* Text Side */}
               <div className="w-full md:w-[55%] p-10 relative">
                  
                  <div className="absolute top-6 right-6 font-['Dancing_Script'] text-2xl text-[#1e4d8c] -rotate-6">
                    Write to me!
                  </div>

                  <h2 className="font-['Playfair_Display'] text-4xl font-bold mb-8 text-[#0f2744]">Get in touch</h2>

                  <div className="space-y-6 mt-12">
                     {/* Address Lines */}
                     <div className="border-b-2 border-[#d6d3d1] pb-1 flex items-end">
                        <Mail className="w-5 h-5 text-[#0f2744]/50 mr-4 mb-1" />
                        <span className="font-medium text-lg text-[#0f2744]">hello@paulinahakman.com</span>
                     </div>
                     <div className="border-b-2 border-[#d6d3d1] pb-1 flex items-end">
                        <Linkedin className="w-5 h-5 text-[#0f2744]/50 mr-4 mb-1" />
                        <span className="font-medium text-lg text-[#0f2744]">linkedin.com/in/phakman</span>
                     </div>
                     <div className="border-b-2 border-[#d6d3d1] pb-1 flex items-end">
                        <MapPin className="w-5 h-5 text-[#0f2744]/50 mr-4 mb-1" />
                        <span className="font-medium text-lg text-[#0f2744]">Leiden, Netherlands</span>
                     </div>
                  </div>

                  <button className="mt-12 w-full border-2 border-[#0f2744] text-[#0f2744] font-bold py-3 hover:bg-[#0f2744] hover:text-white transition-colors uppercase tracking-widest text-sm">
                    Send a Message
                  </button>

               </div>

            </div>

          </div>

        </section>

      </main>

    </div>
  );
}
