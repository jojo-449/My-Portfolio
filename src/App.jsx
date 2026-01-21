import React, { useState } from 'react';

// --- NAVBAR COMPONENT ---
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-teal-100">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* YOUR NAME */}
        <h1 className="text-1.5xl font-bold text-teal-600 tracking-tight">
          AJAGA AYOOLA<span className="text-slate-400">.</span>
        </h1>

        {/* DESKTOP LINKS */}
        <div className=" font-medium text-slate-600 flex gap-4">
          <a href="#home" className="hover:text-teal-600 transition">Home</a>
          <a href="#projects" className="hover:text-teal-600 transition">Projects</a>
          <a href="#about" className="hover:text-teal-600 transition">About</a>
          <a href="#contact" className="hover:text-teal-600 transition">Contact</a>
        </div>
             </div>
    </nav>
  );
};

// --- PROJECT CARD ---
const ProjectCard = ({ title, description, tags, link }) => (
  <div className="group bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
  
    <div className="p-6">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-slate-500 mb-4 text-sm leading-relaxed">{description}</p>
      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map(tag => (
          <span key={tag} className="text-[10px] font-bold uppercase tracking-wider bg-teal-50 text-teal-700 px-3 py-1 rounded-full">{tag}</span>
        ))}
      </div>
      <a href={link} className="text-teal-600 font-bold hover:underline inline-flex items-center">
        View Project <span className="ml-1">→</span>
      </a>
    </div>
  </div>
);

// --- MAIN APP ---
export default function App() {
 const projects = [
  { 
    title: "Real Estate Website", 
    description: "A modern landing page for a luxury property agency with a filterable gallery.", 
    tags: ["React", "Tailwind", "Framer Motion"], 
    image: "/project1.jpg", // This points to the image in your public folder
    link: "https://your-live-site-link.com" 
  },
  { 
    title: "E-Commerce Dashboard", 
    description: "An admin panel to manage products, orders, and customer data with charts.", 
    tags: ["JavaScript", "Chart.js", "Firebase"], 
    image: "/project2.jpg",
    link: "https://your-other-site.com" 
  },
  // Add as many as you want...
];
  

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />

      {/* HERO SECTION */}
      <section id="home" className="pt-40 pb-24 px-6 scroll-mt-24">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-teal-600 font-bold tracking-widest uppercase text-xl mb-4">AJAGA AYOOLA</p>
          <h2 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 leading-tight">
           Building digital products with <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500">Modern Code </span>
          </h2>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
            I create professional websites that help businesses grow. 
            Focused on speed, design, and user experience.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a href="#projects" className="bg-teal-600 text-white px-8 py-4 rounded-xl font-bold shadow-lg shadow-teal-100 hover:bg-teal-700 transition-all">
              View Projects
            </a>
            <a href="#" className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl font-bold hover:bg-slate-50 transition-all">
              Download CV
            </a>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-20 px-6 max-w-6xl mx-auto scroll-mt-24">
        <div className="flex items-center gap-4 mb-12">
           <h2 className="text-3xl font-bold">Featured Work</h2>
           <div className="h-px bg-slate-200 flex-grow"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p, i) => <ProjectCard key={i} {...p} />)}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-24 px-6 bg-white scroll-mt-24">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <div className="relative shrink-0">
             {/* Decorative Teal Box */}
             <div className="absolute -inset-3 bg-teal-100 rounded-2xl rotate-6"></div>
             <div className="w-64 h-80 bg-slate-100 rounded-2xl relative z-10 flex items-center justify-center text-slate-300 font-bold text-xl border border-slate-200">
               [PHOTO]
             </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-6">About Me</h2>
            <p className="text-slate-600 leading-relaxed mb-6 text-lg">
              I am a web developer who believes every pixel matters. I specialize 
              in building responsive, accessible, and fast web applications using 
              modern tools like React and Tailwind CSS.
            </p>
            <div className="grid grid-cols-2 gap-4">
               <div className="flex items-center gap-2 text-slate-700 font-medium">
                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span> UI/UX Design
               </div>
               <div className="flex items-center gap-2 text-slate-700 font-medium">
                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span> React Dev
               </div>
               <div className="flex items-center gap-2 text-slate-700 font-medium">
                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span> Clean Code
               </div>
               <div className="flex items-center gap-2 text-slate-700 font-medium">
                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full"></span> Performance
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-20 px-6 max-w-4xl mx-auto scroll-mt-24">
        <div className="bg-slate-900 rounded-[2.5rem] p-10 md:p-16 text-white text-center shadow-2xl relative overflow-hidden">
          {/* Subtle Teal Glow in background */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-teal-600/20 blur-[100px]"></div>
          
          <h2 className="text-4xl font-bold mb-4 relative z-10">Get In Touch</h2>
          <p className="mb-10 text-slate-400 relative z-10">Have a project in mind? Reach out below!</p>
          
          <form 
            action="https://formspree.io/f/xjgggzro" // REPLACE THIS ID
            method="POST"
            className="max-w-md mx-auto space-y-4 relative z-10"
          >
            <input type="email" name="email" placeholder="Your Email" required className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 text-white outline-none focus:border-teal-500 transition-all" />
            <textarea name="message" placeholder="Your Message" required className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 text-white outline-none h-32 focus:border-teal-500 transition-all"></textarea>
            <button type="submit" className="bg-teal-600 w-full py-4 rounded-xl font-bold hover:bg-teal-500 transition-all transform hover:-translate-y-1">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER WITH SOCIAL LINKS */}
      <footer className="py-16 text-center border-t border-slate-100">
        <h3 className="text-xl font-bold text-slate-800 mb-6">NAME<span className="text-teal-600">.</span></h3>
        
        {/* SOCIAL LINKS HERE */}
        <div className="flex justify-center gap-8 mb-8 text-slate-500">
          <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noreferrer" className="hover:text-teal-600 font-medium transition">LinkedIn</a>
          <a href="https://github.com/yourusername" target="_blank" rel="noreferrer" className="hover:text-teal-600 font-medium transition">GitHub</a>
          <a href="https://twitter.com/yourhandle" target="_blank" rel="noreferrer" className="hover:text-teal-600 font-medium transition">Twitter</a>
          <a href="mailto:your@email.com" className="hover:text-teal-600 font-medium transition">Email</a>
        </div>
        
        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} Designed & Coded by You.
        </p>
      </footer>
    </div>
  );
}