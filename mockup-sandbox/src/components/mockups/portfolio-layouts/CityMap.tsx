import React from 'react';
import { ArrowRight, Mail, Linkedin, MapPin, Compass, Building, GraduationCap, Briefcase, User, Star, Map } from 'lucide-react';
import './_group.css';

export default function CityMap() {
  return (
    <div className="min-h-screen bg-white text-[var(--ink)] font-['Inter'] selection:bg-[var(--sky)] selection:text-white pb-20">
      {/* MAP GRID OVERLAY for entire page */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]" 
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--navy) 1px, transparent 1px),
            linear-gradient(to bottom, var(--navy) 1px, transparent 1px)
          `,
          backgroundSize: '4rem 4rem'
        }}
      />

      {/* STICKY TOP NAV */}
      <nav className="sticky top-0 z-50 bg-[var(--navy)] text-white border-b-4 border-[var(--ocean)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-12 text-xs uppercase tracking-widest font-mono">
            <div className="font-bold flex items-center gap-2">
              <Compass className="w-4 h-4" />
              <span>P.H. // MAP</span>
            </div>
            <div className="hidden md:flex gap-8 overflow-x-auto whitespace-nowrap hide-scrollbar">
              <a href="#profile" className="hover:text-[var(--sky)] transition-colors">5th Ave / Profile</a>
              <a href="#education" className="hover:text-[var(--sky)] transition-colors">Madison / Education</a>
              <a href="#experience" className="hover:text-[var(--sky)] transition-colors">Park / Experience</a>
              <a href="#skills" className="hover:text-[var(--sky)] transition-colors">Lexington / Skills</a>
              <a href="#ambitions" className="hover:text-[var(--sky)] transition-colors">Broadway / Ambitions</a>
            </div>
            <div className="flex md:hidden items-center">
              <Map className="w-5 h-5" />
            </div>
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-x border-[var(--light)] bg-white/80 backdrop-blur-sm shadow-[0_0_40px_rgba(0,0,0,0.02)]">
        
        {/* HERO (Profile) */}
        <section id="profile" className="min-h-[calc(100vh-3rem)] relative flex flex-col justify-center border-b border-[var(--light)] pt-12 pb-24">
          <div className="absolute right-0 top-0 bottom-0 w-2/3 opacity-15 mix-blend-multiply pointer-events-none overflow-hidden">
            <img 
              src="/__mockup/images/busy-street.jpg" 
              alt="City Map Background" 
              className="w-full h-full object-cover object-left"
            />
          </div>
          
          <div className="relative z-10 max-w-2xl border-l-4 border-[var(--navy)] pl-8 py-4 bg-white/60 backdrop-blur-md">
            <div className="font-mono text-[var(--ocean)] text-sm tracking-widest uppercase mb-6 flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Block A — Resident Profile
            </div>
            
            <h1 className="font-['Playfair_Display'] text-6xl md:text-8xl font-black text-[var(--navy)] leading-[0.9] tracking-tighter mb-8 uppercase">
              Paulina<br/>Hakman
            </h1>
            
            <div className="bg-[var(--light)] text-[var(--navy)] font-mono text-xs p-3 mb-8 inline-block border border-[var(--ocean)]">
              COORDINATES: PSYCHOLOGY STUDENT @ LEIDEN (2024–2027) | TARGET: MARKETING / UX / UI
            </div>
            
            <p className="text-lg text-[var(--ink)] leading-relaxed mb-10 max-w-xl font-light">
              "Hi, I'm Paulina — a psychology student at Leiden University with a passion for understanding people and creating meaningful experiences. I lived in New York for two years, and that city shaped how I see design, people, and ambition."
            </p>
            
            <div className="flex flex-wrap gap-4 font-mono uppercase text-sm">
              <a href="#contact" className="bg-[var(--navy)] text-white px-8 py-4 hover:bg-[var(--ocean)] transition-all flex items-center gap-2 border-2 border-[var(--navy)]">
                Connect <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#education" className="bg-transparent text-[var(--navy)] border-2 border-[var(--navy)] px-8 py-4 hover:bg-[var(--light)] transition-all">
                View Blueprint
              </a>
            </div>
          </div>
        </section>

        {/* SECTION DIVIDER */}
        <div className="w-full bg-[var(--navy)] text-white text-center py-2 font-mono text-xs tracking-[0.3em] uppercase border-y-2 border-white">
          — East 42nd Street —
        </div>

        {/* EDUCATION (Block B) */}
        <section id="education" className="min-h-screen py-24 border-b border-[var(--light)] relative">
          <div className="font-mono text-[var(--ocean)] text-sm tracking-widest uppercase mb-12 flex items-center gap-2">
            <GraduationCap className="w-4 h-4" />
            Block B — Educational District
          </div>

          <div className="grid md:grid-cols-2 gap-12 md:gap-24">
            <div className="flex flex-col">
              <div className="border border-[var(--navy)] p-2 bg-white relative group">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[var(--ocean)] -mt-1 -ml-1"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[var(--ocean)] -mt-1 -mr-1"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[var(--ocean)] -mb-1 -ml-1"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[var(--ocean)] -mb-1 -mr-1"></div>
                
                <img 
                  src="/__mockup/images/ny-library.png" 
                  alt="NY Public Library" 
                  className="w-full h-auto aspect-[4/3] object-cover grayscale mix-blend-multiply opacity-80 group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="mt-4 font-mono text-xs text-center tracking-widest text-[var(--navy)] border-b border-[var(--light)] pb-2">
                FIG 1. / BLOCK B / NY PUBLIC LIBRARY
              </div>
            </div>

            <div className="flex flex-col gap-8 justify-center relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-[var(--light)]"></div>
              
              {[
                { school: "Leiden University", years: "2024–2027", desc: "IBP, Applied Cognitive Psychology", type: "Higher Ed" },
                { school: "Adam Mickiewicz Secondary", years: "2019–2022", desc: "High School Education", type: "Secondary" },
                { school: "Parnassos", years: "", desc: "Graphic Design", type: "Certificate" },
                { school: "Harvard Business Publishing", years: "", desc: "Business for All", type: "Certificate" }
              ].map((item, i) => (
                <div key={i} className="relative pl-12 group">
                  <div className="absolute left-4 w-3 h-3 bg-white border-2 border-[var(--navy)] rounded-none -translate-x-1.5 mt-1.5 group-hover:bg-[var(--sky)] transition-colors"></div>
                  <div className="font-mono text-[var(--sky)] text-xs mb-1">{item.type} {item.years ? `// ${item.years}` : ''}</div>
                  <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[var(--navy)] mb-1">{item.school}</h3>
                  <p className="text-[var(--ink)] opacity-80">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION DIVIDER */}
        <div className="w-full bg-[var(--navy)] text-white text-center py-2 font-mono text-xs tracking-[0.3em] uppercase border-y-2 border-white">
          — Madison Avenue —
        </div>

        {/* EXPERIENCE (Block C) */}
        <section id="experience" className="min-h-screen py-24 border-b border-[var(--light)] relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-96 opacity-10 mix-blend-multiply pointer-events-none flex justify-center">
            <img 
              src="/__mockup/images/grand-central.png" 
              alt="Grand Central" 
              className="w-full object-cover object-top"
            />
          </div>

          <div className="relative z-10">
            <div className="font-mono text-[var(--ocean)] text-sm tracking-widest uppercase mb-16 flex items-center justify-center gap-2">
              <Briefcase className="w-4 h-4" />
              Block C — Grand Central District
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-2 border-[var(--navy)] bg-[var(--navy)]">
              {[
                { role: "Bartender", company: "Jazz Coffee & Wines", period: "2024–present", loc: "Current" },
                { role: "Au Pair", company: "Cultural Care", period: "2022–2024", loc: "NYC, USA" },
                { role: "Bartender", company: "Fratelli Sossi", period: "2021–2022", loc: "Poland" },
                { role: "Waitress", company: "Włoski Smak", period: "2020", loc: "Poland" }
              ].map((job, i) => (
                <div key={i} className="bg-white p-8 border-[0.5px] border-[var(--light)] hover:bg-[var(--light)] transition-colors group cursor-crosshair relative">
                  <div className="font-mono text-xs text-[var(--sky)] mb-4 pb-2 border-b border-[var(--sky)]/30 uppercase tracking-wider flex justify-between">
                    <span>Zoning:</span>
                    <span>{job.loc}</span>
                  </div>
                  <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[var(--navy)] mb-2 leading-tight">
                    {job.role}
                  </h3>
                  <div className="text-[var(--ink)] font-medium mb-6">{job.company}</div>
                  <div className="mt-auto pt-4 border-t border-[var(--light)] group-hover:border-[var(--sky)] transition-colors font-mono text-[10px] text-[var(--ocean)]">
                    TIME_REF: {job.period}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION DIVIDER */}
        <div className="w-full bg-[var(--navy)] text-white text-center py-2 font-mono text-xs tracking-[0.3em] uppercase border-y-2 border-white">
          — Park Avenue —
        </div>

        {/* SKILLS (Block D) */}
        <section id="skills" className="min-h-screen py-24 border-b border-[var(--light)] relative">
          <div className="font-mono text-[var(--ocean)] text-sm tracking-widest uppercase mb-16 flex items-center gap-2">
            <Building className="w-4 h-4" />
            Block D — Chrysler Skills District
          </div>

          <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-8">
              <div className="border border-[var(--navy)] border-b-0">
                {[
                  { cat: "Design", items: ["Canva", "Adobe PS", "Adobe AI", "Adobe ID"] },
                  { cat: "Tech", items: ["MS Office", "Excel", "R Language", "Social Media"] },
                  { cat: "Soft Skills", items: ["Under Pressure", "Time Mgmt", "Fast Learner", "Teamwork", "Creativity", "Conflict Resolution", "Adaptability"] },
                  { cat: "Languages", items: ["Polish (Native)", "English (C1)", "Dutch (Beginner)"] }
                ].map((skillGrp, i) => (
                  <div key={i} className="flex flex-col sm:flex-row border-b border-[var(--navy)] group hover:bg-[var(--light)]/30 transition-colors">
                    <div className="sm:w-1/3 bg-[var(--light)]/50 sm:bg-transparent p-6 font-['Playfair_Display'] text-xl font-bold text-[var(--navy)] flex items-center border-b sm:border-b-0 sm:border-r border-[var(--navy)]">
                      {skillGrp.cat}
                    </div>
                    <div className="sm:w-2/3 p-6 flex flex-wrap gap-2">
                      {skillGrp.items.map((skill, j) => (
                        <span key={j} className="inline-block border border-[var(--ink)] text-[var(--ink)] px-3 py-1 text-sm font-mono hover:bg-[var(--navy)] hover:text-white transition-colors cursor-default">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="md:col-span-4 h-full relative min-h-[400px]">
              <div className="absolute inset-0 border border-[var(--navy)] p-2">
                <img 
                  src="/__mockup/images/lamp-post.jpg" 
                  alt="City details" 
                  className="w-full h-full object-cover grayscale mix-blend-multiply opacity-70"
                />
                <div className="absolute inset-x-2 bottom-2 bg-[var(--navy)]/90 text-white p-4 font-mono text-xs">
                  INFRASTRUCTURE DETAIL / SECTOR D
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION DIVIDER */}
        <div className="w-full bg-[var(--navy)] text-white text-center py-2 font-mono text-xs tracking-[0.3em] uppercase border-y-2 border-white">
          — Lexington Avenue —
        </div>

        {/* AMBITIONS (Block E) */}
        <section id="ambitions" className="min-h-[80vh] py-24 border-b border-[var(--light)] relative bg-gradient-to-b from-white to-[var(--light)]/50 flex flex-col items-center justify-center overflow-hidden">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl opacity-40 mix-blend-multiply pointer-events-none">
            <img 
              src="/__mockup/images/statue-of-liberty.jpg" 
              alt="Ambitions" 
              className="w-full object-cover mask-image-b"
              style={{ maskImage: 'linear-gradient(to top, black 20%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to top, black 20%, transparent 100%)' }}
            />
          </div>

          <div className="relative z-10 text-center max-w-3xl px-4">
            <div className="font-mono text-[var(--ocean)] text-sm tracking-widest uppercase mb-8 flex items-center justify-center gap-2">
              <Star className="w-4 h-4" />
              Block E — Liberty Ambitions
            </div>
            <h2 className="font-['Playfair_Display'] text-5xl md:text-7xl font-black text-[var(--navy)] leading-tight mb-8 uppercase">
              Looking for a<br/>first role
            </h2>
            <div className="inline-block bg-white border-2 border-[var(--navy)] px-8 py-4 font-mono text-[var(--navy)]">
              DESTINATION: MARKETING / UX / UI DESIGN
            </div>
          </div>
        </section>

        {/* CONTACT (Block F) */}
        <section id="contact" className="min-h-screen relative bg-[var(--navy)] text-white overflow-hidden flex flex-col">
          <div className="absolute inset-0 opacity-10 mix-blend-screen pointer-events-none">
            <img 
              src="/__mockup/images/central-park.png" 
              alt="Central Park Pattern" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="relative z-10 flex-1 flex flex-col p-8 md:p-16">
            <div className="font-mono text-[var(--sky)] text-sm tracking-widest uppercase mb-auto flex items-center gap-2">
              <User className="w-4 h-4" />
              Block F — Central Park / Connect
            </div>

            <div className="my-auto">
              <h2 className="font-['Playfair_Display'] text-6xl md:text-8xl font-black text-white leading-[0.9] mb-16">
                ESTABLISH<br/>CONTACT
              </h2>

              <div className="grid md:grid-cols-2 gap-8 font-mono">
                <a href="mailto:paulina.hakman@gmail.com" className="group block border border-white/20 p-8 hover:bg-white hover:text-[var(--navy)] transition-colors">
                  <div className="text-xs text-[var(--sky)] group-hover:text-[var(--ocean)] mb-4 uppercase">Direct Line (Email)</div>
                  <div className="text-xl md:text-2xl flex items-center gap-4 break-all">
                    <Mail className="w-6 h-6 flex-shrink-0" />
                    paulina.hakman@gmail.com
                  </div>
                </a>
                
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="group block border border-white/20 p-8 hover:bg-[var(--sky)] hover:border-[var(--sky)] transition-colors">
                  <div className="text-xs text-white/50 group-hover:text-white mb-4 uppercase">Professional Network</div>
                  <div className="text-xl md:text-2xl flex items-center gap-4 break-all">
                    <Linkedin className="w-6 h-6 flex-shrink-0" />
                    Paulina Hakman
                  </div>
                </a>
              </div>
            </div>

            <div className="mt-auto pt-16 flex flex-col sm:flex-row justify-between items-center font-mono text-xs text-white/40">
              <div>P.H. ARCHITECTURAL PORTFOLIO © 2024</div>
              <div>COORDINATES LOGGED: LEIDEN / NY</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
