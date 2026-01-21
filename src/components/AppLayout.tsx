import React, { useState, useEffect, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import EmailSignatureSection from './EmailSignatureSection';

// Profile and certificate images
const profileImage = "https://d64gsuwffb70l.cloudfront.net/695ea1b3a50fcf7f7bffbc20_1767809485113_e5a181a0.jpg";

const certificates = [
  {
    id: 1,
    title: "Build with AI: Leverage Claude Code Subagents",
    skills: ["Anthropic Claude", "Artificial Intelligence (AI)"],
    image: "https://d64gsuwffb70l.cloudfront.net/695ea1b3a50fcf7f7bffbc20_1767809504892_b44c0131.png",
    date: "Dec 18, 2025"
  },
  {
    id: 2,
    title: "Communicating with Confidence",
    skills: ["Communication", "Self-confidence"],
    image: "https://d64gsuwffb70l.cloudfront.net/695ea1b3a50fcf7f7bffbc20_1767809508609_7cc38794.png",
    date: "Dec 18, 2025"
  },
  {
    id: 3,
    title: "Incident Response Leadership for Cybersecurity",
    skills: ["Cybersecurity", "Risk Management", "GRC"],
    image: "https://d64gsuwffb70l.cloudfront.net/695ea1b3a50fcf7f7bffbc20_1767809517437_9463b692.png",
    date: "Dec 18, 2025"
  },
  {
    id: 4,
    title: "Using Python for Automation",
    skills: ["Process Automation", "Python"],
    image: "https://d64gsuwffb70l.cloudfront.net/695ea1b3a50fcf7f7bffbc20_1767809519759_e9e4eddf.png",
    date: "Dec 18, 2025"
  },
  {
    id: 5,
    title: "Critical Thinking for Better Judgment",
    skills: ["Critical Thinking", "Decision-Making"],
    image: "https://d64gsuwffb70l.cloudfront.net/695ea1b3a50fcf7f7bffbc20_1767809520951_f8e1949b.png",
    date: "Dec 19, 2025"
  }
];

const projects = [
  {
    id: 1,
    title: "CapizXplore",
    description: "A tourism website showcasing Capiz, the Seafood Capital of the Philippines. Features attractions, local cuisine, and travel information with an interactive carousel.",
    tech: ["HTML", "CSS", "JavaScript", "Tailwind CSS"],
    images: [
      "https://d64gsuwffb70l.cloudfront.net/695ea1b3a50fcf7f7bffbc20_1767809540406_2023d5e1.jpg",
      "https://d64gsuwffb70l.cloudfront.net/695ea1b3a50fcf7f7bffbc20_1767809543590_340a4c44.jpg",
      "https://d64gsuwffb70l.cloudfront.net/695ea1b3a50fcf7f7bffbc20_1767809545565_8dd68afa.jpg",
      "https://d64gsuwffb70l.cloudfront.net/695ea1b3a50fcf7f7bffbc20_1767809548768_a6fc89ed.jpg",
      "https://d64gsuwffb70l.cloudfront.net/695ea1b3a50fcf7f7bffbc20_1767809551109_01434f56.jpg"
    ]
  },
  {
    id: 2,
    title: "Employee Management System",
    description: "A Laravel-based dashboard for managing departments and employees with CRUD operations, featuring a modern dark UI with statistics tracking.",
    tech: ["Laravel", "PHP", "MySQL", "Tailwind CSS"],
    images: [
      "https://d64gsuwffb70l.cloudfront.net/695ea1b3a50fcf7f7bffbc20_1767809556382_3cd98146.jpg",
      "https://d64gsuwffb70l.cloudfront.net/695ea1b3a50fcf7f7bffbc20_1767809558911_2e24717c.jpg",
      "https://d64gsuwffb70l.cloudfront.net/695ea1b3a50fcf7f7bffbc20_1767809563831_ed4ed0b1.jpg"
    ]
  }
];

const skills = [
  { name: "HTML", level: 90, color: "#E34F26" },
  { name: "CSS", level: 85, color: "#1572B6" },
  { name: "JavaScript", level: 75, color: "#F7DF1E" },
  { name: "PHP", level: 70, color: "#777BB4" },
  { name: "Python", level: 65, color: "#3776AB" },
  { name: "MySQL", level: 70, color: "#4479A1" },
  { name: "Laravel", level: 60, color: "#FF2D20" },
  { name: "Tailwind CSS", level: 80, color: "#06B6D4" },
  { name: "Git", level: 65, color: "#F05032" }
];

const AppLayout: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [focusMode, setFocusMode] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visibleSkills, setVisibleSkills] = useState(false);
  const [visitorCount, setVisitorCount] = useState<number | null>(null);
  const [countAnimating, setCountAnimating] = useState(false);
  const skillsRef = useRef<HTMLDivElement>(null);
  
  const fullName = "Rym Manuel Diestro";
  const sections = ['home', 'about', 'skills', 'projects', 'certificates', 'email-signature', 'contact'];

  // Visitor counter - increment on page load
  useEffect(() => {
    const incrementVisitorCount = async () => {
      try {
        const { data, error } = await supabase.functions.invoke('visitor-counter', {
          body: { action: 'increment' }
        });
        
        if (error) throw error;
        
        if (data?.count) {
          setVisitorCount(data.count);
          setCountAnimating(true);
          setTimeout(() => setCountAnimating(false), 600);
        }
      } catch (err) {
        console.error('Error incrementing visitor count:', err);
        // Try to at least get the count
        try {
          const { data } = await supabase.functions.invoke('visitor-counter', {
            body: { action: 'get' }
          });
          if (data?.count) setVisitorCount(data.count);
        } catch {
          // Silent fail
        }
      }
    };

    incrementVisitorCount();
  }, []);

  // Typewriter effect
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullName.length) {
        setTypedText(fullName.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 100);
    return () => clearInterval(timer);
  }, []);

  // Scroll progress and active section tracking

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);

      // Determine active section
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Skills animation on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibleSkills(true);
        }
      },
      { threshold: 0.3 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const openLightbox = (images: string[], startIndex: number = 0) => {
    setLightboxImages(images);
    setLightboxIndex(startIndex);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setLightboxImages([]);
    setLightboxIndex(0);
  };

  const nextImage = () => {
    setLightboxIndex((prev) => (prev + 1) % lightboxImages.length);
  };

  const prevImage = () => {
    setLightboxIndex((prev) => (prev - 1 + lightboxImages.length) % lightboxImages.length);
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen, lightboxImages.length]);

  const printResume = () => {
    window.print();
  };

  return (
    <div className={`min-h-screen bg-stone-50 text-slate-800 ${focusMode ? 'focus-mode-active' : ''}`}>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-stone-200 z-50">
        <div 
          className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-1 left-0 right-0 z-40 bg-stone-50/90 backdrop-blur-sm border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-xl font-semibold text-slate-800 hover:text-teal-600 transition-colors"
            >
              RMD
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {sections.map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize text-sm font-medium transition-colors ${
                    activeSection === section 
                      ? 'text-teal-600' 
                      : 'text-slate-600 hover:text-teal-600'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>

            {/* Focus Mode Toggle & Mobile Menu */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setFocusMode(!focusMode)}
                className={`p-2 rounded-lg transition-all ${
                  focusMode 
                    ? 'bg-teal-500 text-white' 
                    : 'bg-stone-200 text-slate-600 hover:bg-stone-300'
                }`}
                title="Focus Mode"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg bg-stone-200 text-slate-600 hover:bg-stone-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  {mobileMenuOpen ? (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  ) : (
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-stone-200">
              {sections.map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`block w-full text-left py-2 px-4 capitalize text-sm font-medium transition-colors ${
                    activeSection === section 
                      ? 'text-teal-600 bg-teal-50' 
                      : 'text-slate-600 hover:text-teal-600 hover:bg-stone-100'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Side Navigation Dots */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col space-y-3">
        {sections.map((section) => (
          <button
            key={section}
            onClick={() => scrollToSection(section)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeSection === section 
                ? 'bg-teal-500 scale-125' 
                : 'bg-stone-300 hover:bg-teal-400'
            }`}
            title={section.charAt(0).toUpperCase() + section.slice(1)}
          />
        ))}
      </div>

      {/* Main Content */}
      <main className="pt-16">
        {/* Home Section */}
        <section 
          id="home" 
          className={`min-h-screen flex items-center transition-opacity duration-500 ${
            focusMode && activeSection !== 'home' ? 'opacity-20' : 'opacity-100'
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Profile Image - Unique Diagonal Cut Design */}
              <div className="relative order-2 lg:order-1">
                <div className="relative w-full max-w-md mx-auto">
                  {/* Background Shape */}
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-3xl transform rotate-3 scale-105"></div>
                  {/* Image Container with Clip Path */}
                  <div className="relative overflow-hidden rounded-3xl shadow-2xl" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%)' }}>
                    <img 
                      src={profileImage} 
                      alt="Rym Manuel Diestro"
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                  </div>
                  {/* Floating Badge */}
                  <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-lg px-4 py-3">
                    <p className="text-xs text-slate-500">Currently</p>
                    <p className="text-sm font-semibold text-teal-600">BSIT Student</p>
                  </div>
                </div>
              </div>

              {/* Text Content */}
              <div className="order-1 lg:order-2 text-center lg:text-left">
                <p className="text-teal-600 font-medium mb-2">Hello, I'm</p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-800 mb-4">
                  {typedText}
                  <span className="animate-pulse text-teal-500">|</span>
                </h1>
                <p className="text-xl text-slate-600 mb-6">
                  Information Technology Student
                </p>
                <p className="text-slate-500 mb-8 max-w-lg mx-auto lg:mx-0">
                  Passionate about building web applications and exploring new technologies. 
                  Currently pursuing my degree at Filamer Christian University.
                </p>
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                  <button 
                    onClick={() => scrollToSection('projects')}
                    className="px-6 py-3 bg-teal-500 text-white rounded-xl font-medium hover:bg-teal-600 transition-colors shadow-lg shadow-teal-500/30"
                  >
                    View My Work
                  </button>
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="px-6 py-3 bg-white text-slate-700 rounded-xl font-medium hover:bg-stone-100 transition-colors border border-stone-200"
                  >
                    Get In Touch
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section 
          id="about" 
          className={`py-20 bg-white transition-opacity duration-500 ${
            focusMode && activeSection !== 'about' ? 'opacity-20' : 'opacity-100'
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">About Me</h2>
              <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full"></div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-semibold text-slate-800 mb-4">
                  A dedicated IT student with a passion for web development
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  I am currently pursuing my Bachelor of Science in Information Technology at 
                  <span className="font-semibold text-teal-600"> Filamer Christian University</span>. 
                  My journey in tech has been driven by curiosity and a desire to create meaningful 
                  digital experiences.
                </p>
                <p className="text-slate-600 mb-6 leading-relaxed">
                  Through my coursework and personal projects, I have developed skills in both 
                  frontend and backend development. I enjoy tackling challenges and continuously 
                  learning new technologies to improve my craft.
                </p>
                <div className="flex items-center space-x-4">
                  <button 
                    onClick={printResume}
                    className="flex items-center space-x-2 px-5 py-2.5 bg-slate-800 text-white rounded-lg font-medium hover:bg-slate-700 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                    </svg>
                    <span>Print Resume</span>
                  </button>
                </div>
              </div>

              {/* Education Card */}
              <div className="bg-gradient-to-br from-stone-50 to-stone-100 rounded-2xl p-8 border border-stone-200">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-slate-800">Education</h4>
                    <p className="text-slate-500 text-sm">Current Studies</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-5 border border-stone-200">
                    <h5 className="font-semibold text-slate-800 mb-1">
                      Bachelor of Science in Information Technology
                    </h5>
                    <p className="text-teal-600 font-medium mb-2">Filamer Christian University</p>
                    <p className="text-slate-500 text-sm">Roxas City, Capiz, Philippines</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-xl p-4 border border-stone-200 text-center">
                      <p className="text-2xl font-bold text-teal-600">5+</p>
                      <p className="text-slate-500 text-sm">Certificates</p>
                    </div>
                    <div className="bg-white rounded-xl p-4 border border-stone-200 text-center">
                      <p className="text-2xl font-bold text-teal-600">2+</p>
                      <p className="text-slate-500 text-sm">Projects</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section 
          id="skills" 
          ref={skillsRef}
          className={`py-20 bg-stone-50 transition-opacity duration-500 ${
            focusMode && activeSection !== 'skills' ? 'opacity-20' : 'opacity-100'
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Skills</h2>
              <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full"></div>
              <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
                Technologies and tools I work with
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {skills.map((skill, index) => (
                <div key={skill.name} className="bg-white rounded-xl p-5 border border-stone-200">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-medium text-slate-700">{skill.name}</span>
                    <span className="text-sm text-slate-500">{skill.level}%</span>
                  </div>
                  <div className="h-3 bg-stone-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full transition-all duration-1000 ease-out"
                      style={{ 
                        width: visibleSkills ? `${skill.level}%` : '0%',
                        backgroundColor: skill.color,
                        transitionDelay: `${index * 100}ms`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section 
          id="projects" 
          className={`py-20 bg-white transition-opacity duration-500 ${
            focusMode && activeSection !== 'projects' ? 'opacity-20' : 'opacity-100'
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Projects</h2>
              <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full"></div>
              <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
                Some of the projects I have worked on
              </p>
            </div>

            <div className="space-y-16">
              {projects.map((project, projectIndex) => (
                <div 
                  key={project.id} 
                  className={`grid lg:grid-cols-2 gap-8 items-center ${
                    projectIndex % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Project Images */}
                  <div className={`${projectIndex % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="grid grid-cols-2 gap-3">
                      {project.images.slice(0, 4).map((image, imgIndex) => (
                        <button
                          key={imgIndex}
                          onClick={() => openLightbox(project.images, imgIndex)}
                          className={`relative overflow-hidden rounded-xl border border-stone-200 hover:border-teal-400 transition-all hover:shadow-lg ${
                            imgIndex === 0 ? 'col-span-2' : ''
                          }`}
                        >
                          <img 
                            src={image} 
                            alt={`${project.title} screenshot ${imgIndex + 1}`}
                            className="w-full h-auto object-cover"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-teal-500/0 hover:bg-teal-500/10 transition-colors flex items-center justify-center">
                            <svg className="w-8 h-8 text-white opacity-0 hover:opacity-100 transition-opacity drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                            </svg>
                          </div>
                        </button>
                      ))}
                    </div>
                    {project.images.length > 4 && (
                      <button
                        onClick={() => openLightbox(project.images, 0)}
                        className="mt-3 text-sm text-teal-600 hover:text-teal-700 font-medium"
                      >
                        +{project.images.length - 4} more images
                      </button>
                    )}
                  </div>

                  {/* Project Info */}
                  <div className={`${projectIndex % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <h3 className="text-2xl font-bold text-slate-800 mb-4">{project.title}</h3>
                    <p className="text-slate-600 mb-6 leading-relaxed">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <span 
                          key={tech}
                          className="px-3 py-1.5 bg-stone-100 text-slate-600 rounded-lg text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Certificates Section */}
        <section 
          id="certificates" 
          className={`py-20 bg-stone-50 transition-opacity duration-500 ${
            focusMode && activeSection !== 'certificates' ? 'opacity-20' : 'opacity-100'
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Certificates</h2>
              <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full"></div>
              <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
                Professional certifications from LinkedIn Learning
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {certificates.map((cert) => (
                <div 
                  key={cert.id}
                  className="bg-white rounded-xl overflow-hidden border border-stone-200 hover:border-teal-400 transition-all hover:shadow-lg group"
                >
                  <button
                    onClick={() => openLightbox([cert.image], 0)}
                    className="w-full overflow-hidden"
                  >
                    <img 
                      src={cert.image} 
                      alt={cert.title}
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                  </button>
                  <div className="p-5">
                    <h4 className="font-semibold text-slate-800 mb-2 line-clamp-2">{cert.title}</h4>
                    <p className="text-sm text-slate-500 mb-3">{cert.date}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {cert.skills.map((skill) => (
                        <span 
                          key={skill}
                          className="px-2 py-1 bg-teal-50 text-teal-600 rounded text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Email Signature Section */}
        <EmailSignatureSection focusMode={focusMode} activeSection={activeSection} />

        {/* Contact Section */}
        <section 
          id="contact" 
          className={`py-20 bg-white transition-opacity duration-500 ${
            focusMode && activeSection !== 'contact' ? 'opacity-20' : 'opacity-100'
          }`}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 mb-4">Get In Touch</h2>
              <div className="w-20 h-1 bg-teal-500 mx-auto rounded-full"></div>
              <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
                Feel free to reach out for collaborations or just a friendly chat
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/rym-manuel-diestro-9189663a0/"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-stone-50 rounded-2xl p-8 text-center hover:bg-blue-50 transition-colors border border-stone-200 hover:border-blue-300"
              >
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
                <h4 className="font-semibold text-slate-800 mb-1">LinkedIn</h4>
                <p className="text-sm text-slate-500">Connect with me</p>
              </a>

              {/* Messenger */}
              <a
                href="https://www.messenger.com/e2ee/t/24929223433447062/"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-stone-50 rounded-2xl p-8 text-center hover:bg-purple-50 transition-colors border border-stone-200 hover:border-purple-300"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0C5.373 0 0 4.974 0 11.111c0 3.498 1.744 6.614 4.469 8.654V24l4.088-2.242c1.092.301 2.246.464 3.443.464 6.627 0 12-4.974 12-11.111S18.627 0 12 0zm1.191 14.963l-3.055-3.26-5.963 3.26L10.732 8l3.131 3.259L19.752 8l-6.561 6.963z"/>
                  </svg>
                </div>
                <h4 className="font-semibold text-slate-800 mb-1">Messenger</h4>
                <p className="text-sm text-slate-500">Send me a message</p>
              </a>

              {/* Email */}
              <a
                href="mailto:rymdiestro@gmail.com"
                className="group bg-stone-50 rounded-2xl p-8 text-center hover:bg-red-50 transition-colors border border-stone-200 hover:border-red-300"
              >
                <div className="w-16 h-16 bg-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h4 className="font-semibold text-slate-800 mb-1">Email</h4>
                <p className="text-sm text-slate-500">rymdiestro@gmail.com</p>
              </a>
            </div>
          </div>
        </section>

        {/* Footer with Visitor Counter */}
        <footer className="py-8 bg-slate-800 text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-slate-400">
                &copy; {new Date().getFullYear()} Rym Manuel Diestro. All rights reserved.
              </p>
              
              {/* Visitor Counter */}
              {visitorCount !== null && (
                <div className="flex items-center space-x-2 text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  <span className="text-sm">
                    <span 
                      className={`inline-block font-semibold text-teal-400 transition-transform duration-300 ${
                        countAnimating ? 'scale-125' : 'scale-100'
                      }`}
                    >
                      {visitorCount.toLocaleString()}
                    </span>
                    {' '}visitors
                  </span>
                </div>
              )}
            </div>
          </div>
        </footer>
      </main>

      {/* Lightbox Modal */}

      {lightboxOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {lightboxImages.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                className="absolute left-4 text-white/80 hover:text-white p-2"
              >
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                className="absolute right-4 text-white/80 hover:text-white p-2"
              >
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          <img 
            src={lightboxImages[lightboxIndex]} 
            alt="Lightbox"
            className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />

          {lightboxImages.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
              {lightboxImages.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => { e.stopPropagation(); setLightboxIndex(index); }}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    index === lightboxIndex ? 'bg-white scale-125' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Print Styles */}
      <style>{`
        @media print {
          nav, .fixed, footer, button {
            display: none !important;
          }
          section {
            opacity: 1 !important;
            page-break-inside: avoid;
          }
          .min-h-screen {
            min-height: auto;
          }
        }
      `}</style>
    </div>
  );
};

export default AppLayout;
