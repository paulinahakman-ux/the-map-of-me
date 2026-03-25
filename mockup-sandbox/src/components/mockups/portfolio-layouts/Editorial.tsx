import React, { useEffect, useState } from 'react';
import './_group.css';
import { ArrowUpRight } from 'lucide-react';

export default function Editorial() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#0f2744] overflow-x-hidden selection:bg-[#dbeafe] selection:text-[#0f2744]">
      {/* NAV */}
      <nav className="fixed top-0 left-0 w-full z-50 mix-blend-difference text-white px-6 py-4 flex justify-between items-center pointer-events-none">
        <div className="font-['Playfair_Display'] text-sm tracking-widest uppercase font-semibold">Paulina Hakman</div>
        <div className="font-['Inter'] text-xs tracking-widest uppercase flex items-center gap-4">
          <span>01</span>
          <span className="w-8 h-[1px] bg-white"></span>
          <span>Index</span>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative w-full min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 pt-24 pb-12 overflow-hidden">
        <div 
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            backgroundImage: `url('/__mockup/images/busy-street.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.15,
            transform: `translateY(${scrollY * 0.2}px)`
          }}
        />
        
        <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-start">
          <h1 className="font-['Playfair_Display'] text-[12vw] leading-[0.85] font-black tracking-tighter text-[#0f2744] mix-blend-multiply">
            PAULINA<br />
            HAKMAN
          </h1>
          
          <div className="mt-16 md:mt-24 max-w-2xl ml-auto md:mr-12 xl:mr-24 border-l-2 border-[#1e4d8c] pl-6 md:pl-10 py-2">
            <h2 className="font-['Playfair_Display'] italic text-2xl md:text-4xl lg:text-5xl leading-tight text-[#1e4d8c] mb-6">
              "Psychology student. NYC alumna. Designer in training."
            </h2>
            <p className="font-['Inter'] text-sm md:text-base font-light text-[#0f2744]/80 leading-relaxed max-w-md">
              Currently studying Psychology at Leiden University, with a rich background of experiences spanning New York, the Netherlands, and globally. I bring a unique psychological lens to UX/UI design and marketing, striving to create experiences that deeply resonate with human behavior.
            </p>
          </div>
        </div>
      </header>

      {/* ISSUE LINE */}
      <div className="w-full bg-[#0f2744] text-white py-3 px-6 text-center font-['Inter'] text-xs tracking-[0.2em] uppercase border-y border-[#0f2744]">
        Issue No. 01 — The Manhattan Edition — 2025
      </div>

      {/* EDUCATION */}
      <section className="relative w-full py-24 md:py-32 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          <div className="lg:col-span-7 relative">
            <div className="aspect-[3/4] md:aspect-square lg:aspect-[4/5] w-full relative group overflow-hidden bg-gray-50">
              <img 
                src="/__mockup/images/ny-library.png" 
                alt="New York Public Library" 
                className="absolute inset-0 w-full h-full object-cover mix-blend-multiply grayscale contrast-125 transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 md:-bottom-12 md:-right-12 text-[#dbeafe] font-['Playfair_Display'] text-[15rem] leading-none font-black select-none pointer-events-none z-[-1]">
              01
            </div>
          </div>
          
          <div className="lg:col-span-5 flex flex-col pt-12">
            <span className="font-['Inter'] text-[10px] tracking-[0.3em] uppercase font-semibold text-[#3d7abf] mb-8">Education</span>
            
            <h3 className="font-['Playfair_Display'] text-5xl md:text-6xl text-[#0f2744] font-bold mb-10 leading-none">
              The <br/>Academic <br/>Pursuit.
            </h3>
            
            <div className="prose prose-lg font-['Inter'] text-[#0f2744]/80 font-light leading-relaxed">
              <p className="first-letter:font-['Playfair_Display'] first-letter:text-7xl first-letter:font-bold first-letter:text-[#0f2744] first-letter:mr-3 first-letter:float-left">
                My academic journey is anchored at Leiden University, where I am currently pursuing my BSc in Psychology. The rigorous curriculum, undertaken in English, has profoundly shaped my understanding of cognitive processes and human behavior—insights that I consistently apply to design thinking. Expected to graduate in June 2026, my time in Leiden has been marked by deep theoretical exploration and practical application.
              </p>
              <p className="mt-6">
                Prior to the Netherlands, the vibrant energy of New York City formed the backdrop of my earlier education. At The Kew-Forest School, I completed my High School Diploma (2020-2023), engaging heavily in Model UN and student leadership, laying the groundwork for a globally-minded approach to problem-solving.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="w-full relative bg-white pb-24">
        <div className="relative w-full h-[40vh] md:h-[60vh] bg-[#0f2744] flex items-center justify-center overflow-hidden">
          <img 
            src="/__mockup/images/grand-central.png" 
            alt="Grand Central" 
            className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-40 grayscale"
          />
          <h2 className="relative z-10 font-['Playfair_Display'] text-6xl md:text-8xl lg:text-[10vw] text-white font-black tracking-tight">
            EXPERIENCE
          </h2>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-20">
            {/* Article 1 */}
            <article className="border-t-2 border-[#0f2744] pt-6">
              <span className="font-['Inter'] text-xs font-semibold tracking-widest uppercase text-[#3d7abf] mb-4 block">Sept 2024 — Present</span>
              <h3 className="font-['Playfair_Display'] text-3xl font-bold text-[#0f2744] mb-2">Student Ambassador</h3>
              <div className="font-['Playfair_Display'] italic text-xl text-[#1e4d8c] mb-6">Leiden University</div>
              <p className="font-['Inter'] text-sm leading-relaxed text-[#0f2744]/80 font-light">
                Serving as the face of the Psychology program, orchestrating open days and guiding prospective students. The role demands exceptional communication and empathy—translating complex academic structures into accessible, welcoming narratives for incoming cohorts.
              </p>
            </article>

            {/* Article 2 */}
            <article className="border-t-2 border-[#0f2744] pt-6">
              <span className="font-['Inter'] text-xs font-semibold tracking-widest uppercase text-[#3d7abf] mb-4 block">Summer 2023 & 2024</span>
              <h3 className="font-['Playfair_Display'] text-3xl font-bold text-[#0f2744] mb-2">Office Assistant</h3>
              <div className="font-['Playfair_Display'] italic text-xl text-[#1e4d8c] mb-6">Medik-Link, NYC</div>
              <p className="font-['Inter'] text-sm leading-relaxed text-[#0f2744]/80 font-light">
                Managed critical front-office operations in a fast-paced medical environment. Responsibilities included database management, patient communication, and ensuring seamless administrative flow. A true lesson in organizational resilience and interpersonal tact.
              </p>
            </article>

            {/* Article 3 */}
            <article className="border-t-2 border-[#0f2744] pt-6 md:col-span-2 lg:col-span-1 lg:col-start-2">
              <span className="font-['Inter'] text-xs font-semibold tracking-widest uppercase text-[#3d7abf] mb-4 block">2020 — 2023</span>
              <h3 className="font-['Playfair_Display'] text-3xl font-bold text-[#0f2744] mb-2">Leadership & Advocacy</h3>
              <div className="font-['Playfair_Display'] italic text-xl text-[#1e4d8c] mb-6">Various Roles, NYC</div>
              <p className="font-['Inter'] text-sm leading-relaxed text-[#0f2744]/80 font-light">
                A period defined by active leadership: serving as Model UN Vice President, Mock Trial Lawyer, and volunteering extensively at NYC hospitals. These experiences cultivated a sharp analytical mind and an unwavering commitment to advocacy and community engagement.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="relative w-full bg-[#0f2744] text-white py-32 px-6 md:px-12 lg:px-24 overflow-hidden">
        <div className="absolute top-0 right-0 w-full md:w-2/3 h-full opacity-20 pointer-events-none">
          <img 
            src="/__mockup/images/lamp-post.jpg" 
            alt="Lamp Post" 
            className="w-full h-full object-cover object-right mix-blend-screen"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-['Playfair_Display'] text-[8vw] md:text-8xl leading-none font-black text-[#dbeafe] mb-12">
              The <br/>Toolkit
            </h2>
            <div className="font-['Playfair_Display'] italic text-3xl md:text-4xl text-white/90 border-l-4 border-[#3d7abf] pl-8 py-2">
              "A toolkit built on curiosity, bridging the analytical and the creative."
            </div>
          </div>
          
          <div className="space-y-12">
            <div>
              <h4 className="font-['Inter'] text-sm tracking-widest uppercase text-[#3d7abf] font-semibold mb-4">Design & Creativity</h4>
              <p className="font-['Inter'] text-lg md:text-xl font-light leading-relaxed text-white/80">
                Visual exploration is executed primarily through <span className="text-white font-medium">Canva</span>, <span className="text-white font-medium">Adobe Photoshop</span>, <span className="text-white font-medium">Illustrator</span>, and <span className="text-white font-medium">InDesign</span>. The focus is always on creating elegant, user-centric interfaces and compelling visual narratives.
              </p>
            </div>
            
            <div className="w-full h-[1px] bg-white/20"></div>
            
            <div>
              <h4 className="font-['Inter'] text-sm tracking-widest uppercase text-[#3d7abf] font-semibold mb-4">Technical & Analytical</h4>
              <p className="font-['Inter'] text-lg md:text-xl font-light leading-relaxed text-white/80">
                Data and systems management is handled with proficiency in <span className="text-white font-medium">Microsoft Excel</span>, <span className="text-white font-medium">R Language</span> (for statistical analysis), and robust <span className="text-white font-medium">Social Media Management</span> platforms.
              </p>
            </div>
            
            <div className="w-full h-[1px] bg-white/20"></div>
            
            <div>
              <h4 className="font-['Inter'] text-sm tracking-widest uppercase text-[#3d7abf] font-semibold mb-4">Linguistics</h4>
              <p className="font-['Inter'] text-lg md:text-xl font-light leading-relaxed text-white/80">
                Fluent communication spans <span className="text-white font-medium">English</span> (Native), <span className="text-white font-medium">Polish</span> (Native), and <span className="text-white font-medium">Spanish</span> (Intermediate), allowing for diverse, cross-cultural collaboration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AMBITIONS */}
      <section className="relative w-full py-32 px-6 overflow-hidden bg-[#fafafa]">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">
          <h2 className="font-['Playfair_Display'] italic text-5xl md:text-7xl lg:text-8xl text-[#0f2744] mb-12">
            Reaching for Liberty
          </h2>
          <p className="font-['Inter'] text-lg md:text-2xl font-light leading-relaxed text-[#0f2744]/80 max-w-2xl">
            My ambition is to forge a career at the intersection of Psychology and Design. Whether in UX/UI, marketing, or product strategy, I am driven by the desire to craft elegant solutions that respect human cognition and elevate the user experience. I am currently seeking opportunities where I can apply my analytical rigor and creative vision.
          </p>
        </div>
        
        <div className="w-full max-w-2xl mx-auto mt-16 relative">
          <img 
            src="/__mockup/images/statue-of-liberty.jpg" 
            alt="Statue of Liberty" 
            className="w-full h-auto object-contain mix-blend-multiply opacity-80 filter contrast-125 grayscale"
            style={{
              transform: `translateY(${(scrollY - 2000) * 0.1}px)`
            }}
          />
        </div>
      </section>

      {/* CONTACT */}
      <section className="relative w-full min-h-screen bg-white flex flex-col items-center justify-center px-6 py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.03] mix-blend-multiply">
          <img 
            src="/__mockup/images/central-park.png" 
            alt="Central Park" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-10 w-full max-w-5xl mx-auto text-center">
          <h2 className="font-['Playfair_Display'] text-[15vw] md:text-[12vw] leading-none font-black text-[#0f2744] tracking-tighter mb-16">
            WRITE TO ME
          </h2>
          
          <div className="flex flex-col items-center space-y-8">
            <a 
              href="mailto:paulinahakman@gmail.com" 
              className="group flex items-center font-['Playfair_Display'] italic text-3xl md:text-5xl text-[#1e4d8c] hover:text-[#3d7abf] transition-colors"
            >
              paulinahakman@gmail.com
              <ArrowUpRight className="ml-4 w-8 h-8 md:w-12 md:h-12 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </a>
            
            <a 
              href="https://linkedin.com/in/paulina-hakman-7a24b025b" 
              target="_blank"
              rel="noreferrer"
              className="group flex items-center font-['Playfair_Display'] italic text-3xl md:text-5xl text-[#1e4d8c] hover:text-[#3d7abf] transition-colors"
            >
              LinkedIn Profile
              <ArrowUpRight className="ml-4 w-8 h-8 md:w-12 md:h-12 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-[#0f2744] text-white py-6 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center text-xs font-['Inter'] tracking-widest uppercase">
        <p className="mb-4 md:mb-0">© 2025 Paulina Hakman</p>
        <p className="text-center md:text-left">All illustrations featured are part of the Manhattan Collection</p>
        <p className="mt-4 md:mt-0 text-[#3d7abf]">Issue No. 01</p>
      </footer>
    </div>
  );
}
