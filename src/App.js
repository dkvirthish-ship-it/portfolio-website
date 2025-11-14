import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Github, Linkedin, Mail, ChevronDown, Menu, X, ExternalLink } from 'lucide-react';

// --- DATA MOVED OUTSIDE COMPONENT FOR PERFORMANCE ---

const navItems = ['About', 'Internships', 'Projects', 'Skills', 'Certifications', 'Education', 'Contact'];

const certificates = [
  { title: 'Prompt Engineering for ChatGPT', org: 'Coursera - Vanderbilt University', date: 'Oct 2025', icon: '🤖', verify: 'https://coursera.org/verify/2950JR7EKYH9', image: '/certificates/prompt-engineering.jpeg' },
  { title: 'Molecular Docking Series', org: 'Discovery Boulevard', date: 'Jul 2025', icon: '🔬', verify: 'DB/MDS/20/07/25/0012', image: '/certificates/molecular-docking.jpg' },
  { title: 'Precision Medicine Conclave', org: 'Professional Development', date: '2025', icon: '🧬', verify: '', image: '/certificates/precision-med-conclave.jpg' },
  { title: 'Introduction to Systems Biology', org: 'Coursera - Mount Sinai', date: 'Apr 2024', icon: '🧬', verify: 'https://coursera.org/verify/FRJTAQT6GT2D', image: '/certificates/systems-biology.jpg' },
  { title: 'Cybersecurity Analyst Simulation', org: 'Forage - Mastercard', date: 'Mar 2024', icon: '🔐', verify: 'dQafv4kux6WCBjRCk', image: '/certificates/cybersecurity.jpg' },
  { title: 'Introduction to Genomic Technologies', org: 'Coursera - Johns Hopkins', date: 'Feb 2025', icon: '🧪', verify: 'coursera.org/verify/P67H20IV3BO1', image: '/certificates/genomic-tech.jpg' },
  { title: 'Genetic Sciences Simulation', org: 'Forage - Genentech', date: 'Feb 2024', icon: '🧬', verify: 'WHvEQmorx9Qc8vhJB', image: '/certificates/genetic-sciences.jpg' },
  { title: 'Bioinformatics Methods I', org: 'Coursera - University of Toronto', date: 'Feb 2024', icon: '💻', verify: 'https://coursera.org/verify/3NPA35LDJD6DT', image: '/certificates/bioinformatics.jpg' },
  { title: 'Python Essentials 2', org: 'Cisco - Skill for All', date: 'Jan 2024', icon: '🐍', verify: 'verify.mygreatlearning.com/NUMNNOTP', image: '/certificates/python-2.jpg' },
  { title: 'Excel Certification', org: 'Great Learning', date: '2023', icon: '📊', verify: 'https://verify.mygreatlearning.com/OLQELAEH', image: '/certificates/excel-certification.jpg' },
  { title: 'Python for Data Science', org: 'Great Learning', date: 'Oct 2023', icon: '📊', verify: 'verify.mygreatlearning.com/OLQELAEH', image: '/certificates/python-data-science.jpg' },
  { title: 'Public Speaking', org: 'Professional Development', date: '2023', icon: '🎤', verify: '', image: '/certificates/public-speaking.jpg' },
  { title: 'Python Essentials 1', org: 'Cisco - Skill for All', date: 'Sep 2023', icon: '🔤', verify: 'VIRTHISH D K', image: '/certificates/python-1.jpg' }
];

const webinars = [
  { title: 'Shaping the Future of Personalized Medicine', date: 'Jul 2025', topics: ['Genomics', 'Digital Health', 'Precision Medicine', 'Pharmacogenomics'] },
  { title: 'Molecular Docking Workshop', date: 'Jul 2025', topics: ['Computational Drug Discovery', 'AI-based Structure Prediction', 'Python Automation'] },
  { title: 'NGS for Drug-Resistant TB', date: 'Jul 2025', topics: ['Next-Gen Sequencing', 'Diagnostic Integration', 'National TB Programs'] },
  { title: 'AI in Chemical Synthesis', date: 'Mar 2025', topics: ['Computer-Aided Synthesis', 'Green Chemistry', 'Route Optimization'] },
  { title: 'AI Tools in Biological Research', date: 'Feb 2025', topics: ['AlphaFold', 'Drug Discovery', 'Computational Biology', 'Structural Biology'] }
];

const skills = [
  { title: 'Biotechnology', icon: '🧬', color: 'purple', skills: ['Molecular Docking', 'Gene manipulation', 'Cell Culture', 'Virtual screening', 'Disease Surveillance', 'Tea Processing & Quality'] },
  { title: 'Analytical', icon: '🔬', color: 'green', skills: ['UV Spectrophotometry', 'Kjeldahl Protein Analysis', 'DPPH Assays', 'Folin-Ciocalteu Method', 'Laboratory Testing'] },
  { title: 'Technologies', icon: '⚙️', color: 'indigo', skills: ['Arduino', 'IR Sensors', 'Lab Equipment', 'Data Analysis Tools', 'Analytical Instruments'] },
  { title: 'Soft Skills', icon: '🎯', color: 'orange', skills: ['Project Management', 'Leadership', 'Teamwork', 'Time Management', 'Critical Thinking', 'Quality Control'] },
  { title: 'Specialized', icon: '📚', color: 'pink', skills: ['AI in Biological Research', 'Molecular Docking', 'Genomics & Precision Medicine', 'Drug Discovery', 'Chemical Synthesis'] },
  { title: 'Programming', icon: '💻', color: 'blue', skills: ['Python', 'Java'] },
];

const education = [
  { title: 'Bachelor of Technology in Biotechnology', org: 'Lovely Professional University', location: 'Phagwara, Punjab', date: 'Aug 2023 - Present', grade: 'CGPA: 7.88', icon: '🎓', color: 'blue', tags: ['Currently Pursuing', 'B.Tech', 'Biotechnology'] },
  { title: 'Senior Secondary Education (ISC)', org: 'International Community School', location: 'Kotagiri, The Nilgiris, Tamil Nadu', date: 'May 2021', grade: '86%', icon: '📚', color: 'purple', tags: ['Grade XII', 'ISC Board'] },
  { title: 'Secondary Education (ICSE)', org: 'International Community School', location: 'Kotagiri, The Nilgiris, Tamil Nadu', date: 'Apr 2019', grade: '82%', icon: '📖', color: 'green', tags: ['Grade X', 'ICSE Board'] }
];

const contactInfo = [
  { title: 'Email', icon: <Mail className="w-6 h-6 text-blue-600" />, desc: 'Drop me a line anytime', content: ['dkvirthish@gmail.com', 'dkv2149@lpu.in'], color: 'blue' },
  { title: 'Phone', icon: '📱', desc: 'Call me during business hours', content: ['+91 9361085412'], color: 'green' },
  { title: 'Location', icon: '📍', desc: 'Based in Tamil Nadu', content: ['Kotagiri, Tamil Nadu 643 217, India'], color: 'purple' }
];

// --- COMPONENT START ---

const PortfolioWebsite = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);
  const [activeSection, setActiveSection] = useState('');
  const canvasRef = useRef(null);

  // Molecular Animation with throttling
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const molecules = [];
    const moleculeCount = 60; // Reduced for better performance

    class Molecule {
      constructor(type) {
        this.type = type;
        this.reset();
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.z = Math.random() * 1000;
        this.size = 3 + Math.random() * 4;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.speedZ = (Math.random() - 0.5) * 0.5;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        
        if (this.type === 'protein') {
          this.color = 'hsla(210, 80%, 50%, 0.7)';
        } else if (this.type === 'dna') {
          this.color = 'hsla(150, 70%, 45%, 0.7)';
        } else {
          this.color = 'hsla(280, 70%, 55%, 0.7)';
        }
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.z += this.speedZ;
        this.rotation += this.rotationSpeed;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        if (this.z < 0 || this.z > 1000) this.speedZ *= -1;
      }

      draw() {
        const scale = 1000 / (1000 + this.z);
        const x2d = this.x * scale + canvas.width / 2 * (1 - scale);
        const y2d = this.y * scale + canvas.height / 2 * (1 - scale);
        const size2d = this.size * scale;

        ctx.save();
        ctx.translate(x2d, y2d);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = scale;

        if (this.type === 'protein') {
          ctx.strokeStyle = this.color;
          ctx.lineWidth = 2 * scale;
          ctx.beginPath();
          for (let i = 0; i < 10; i++) {
            const angle = (i / 10) * Math.PI * 2;
            const radius = size2d * 2;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius - i * 2;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        } else if (this.type === 'dna') {
          ctx.strokeStyle = this.color;
          ctx.lineWidth = 1.5 * scale;
          for (let strand = 0; strand < 2; strand++) {
            ctx.beginPath();
            for (let i = 0; i < 15; i++) {
              const angle = (i / 15) * Math.PI * 4 + strand * Math.PI;
              const radius = size2d * 1.5;
              const x = Math.cos(angle) * radius;
              const y = i * 2 - 15;
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.stroke();
          }
        } else {
          ctx.fillStyle = this.color;
          ctx.beginPath();
          ctx.arc(0, 0, size2d, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }
    }

    const types = ['protein', 'dna', 'rna'];
    for (let i = 0; i < moleculeCount; i++) {
      molecules.push(new Molecule(types[i % 3]));
    }

    let animationId;
    let lastFrameTime = 0;
    const fps = 30; // Throttle to 30fps
    const frameInterval = 1000 / fps;

    const animate = (currentTime) => {
      const deltaTime = currentTime - lastFrameTime;

      if (deltaTime >= frameInterval) {
        ctx.fillStyle = 'rgba(249, 250, 251, 0.15)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        molecules.forEach(molecule => {
          molecule.update();
          molecule.draw();
        });

        for (let i = 0; i < molecules.length; i++) {
          for (let j = i + 1; j < molecules.length; j++) {
            const dx = molecules[i].x - molecules[j].x;
            const dy = molecules[i].y - molecules[j].y;
            const dz = molecules[i].z - molecules[j].z;
            const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (distance < 150) {
              const scale1 = 1000 / (1000 + molecules[i].z);
              const scale2 = 1000 / (1000 + molecules[j].z);
              const x1 = molecules[i].x * scale1 + canvas.width / 2 * (1 - scale1);
              const y1 = molecules[i].y * scale1 + canvas.height / 2 * (1 - scale1);
              const x2 = molecules[j].x * scale2 + canvas.width / 2 * (1 - scale2);
              const y2 = molecules[j].y * scale2 + canvas.height / 2 * (1 - scale2);

              ctx.strokeStyle = `rgba(100, 116, 139, ${0.3 * (1 - distance / 150)})`;
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(x1, y1);
              ctx.lineTo(x2, y2);
              ctx.stroke();
            }
          }
        }
        lastFrameTime = currentTime;
      }

      animationId = requestAnimationFrame(animate);
    };

    animate(0);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Active section detection on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'internships', 'projects', 'skills', 'certifications', 'education', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Modal focus management
  useEffect(() => {
    if (selectedCert) {
      document.body.style.overflow = 'hidden';
      const firstFocusableElement = document.querySelector('.modal-content button');
      if (firstFocusableElement) {
        firstFocusableElement.focus();
      }
    } else {
      document.body.style.overflow = 'unset';
    }

    const handleEscape = (e) => {
      if (e.key === 'Escape' && selectedCert) {
        setSelectedCert(null);
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [selectedCert]);

  const scrollToSection = useCallback((id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMenuOpen(false);
  }, []);

  // Form validation state
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formErrors, setFormErrors] = useState({});

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) errors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errors.email = 'Email is invalid';
    if (!formData.subject.trim()) errors.subject = 'Subject is required';
    if (!formData.message.trim()) errors.message = 'Message is required';
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length === 0) {
      // Integration ready - add your backend endpoint here
      console.log('Form submitted:', formData);
      alert('Thank you! Your message has been sent. (Note: Connect to a backend service to enable actual sending)');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setFormErrors({});
    } else {
      setFormErrors(errors);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };


  return (
    <div className="bg-gray-50 text-gray-900 font-serif">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm" role="navigation" aria-label="Main navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-blue-900">Portfolio</div>
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium ${
                    activeSection === item.toLowerCase() ? 'text-blue-600 border-b-2 border-blue-600' : ''
                  }`}
                  aria-current={activeSection === item.toLowerCase() ? 'page' : undefined}
                >
                  {item}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setMenuOpen(!menuOpen)} 
              className="md:hidden text-gray-700 hover:text-blue-600"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-200">
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`block w-full text-left text-gray-700 hover:text-blue-600 transition-colors duration-300 py-2 font-medium ${
                    activeSection === item.toLowerCase() ? 'text-blue-600' : ''
                  }`}
                  aria-current={activeSection === item.toLowerCase() ? 'page' : undefined}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-16">
        <canvas ref={canvasRef} className="absolute inset-0 z-0" aria-hidden="true"></canvas>
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto py-20">
          <div className="space-y-8 animate-fade-in">
            <h1 className="text-6xl sm:text-7xl md:text-8xl font-bold mb-4 text-gray-900">DK VIRTHISH</h1>
            <div className="space-y-3">
              <p className="text-2xl sm:text-3xl md:text-4xl font-semibold text-blue-900">Aspiring Computational Biologist</p>
              <p className="text-lg sm:text-xl text-blue-700 font-medium">Research Enthusiast | Tech Innovator</p>
            </div>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-2xl mx-auto mt-6">
              Bridging Biology and Technology
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10">
              <button onClick={() => scrollToSection('projects')} className="px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold text-lg transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:scale-105">
                View My Work
              </button>
              <button onClick={() => scrollToSection('contact')} className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-lg font-semibold text-lg hover:bg-blue-600 hover:text-white transition-all duration-300 hover:scale-105">
                Contact Me
              </button>
            </div>
            <div className="flex justify-center gap-6 mt-12">
              <a href="https://www.linkedin.com/in/virthish-dk" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:bg-blue-600 hover:text-white transition-all duration-300" aria-label="LinkedIn Profile">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="https://github.com/dkvirthish-ship-it" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:bg-gray-800 hover:text-white transition-all duration-300" aria-label="GitHub Profile">
                <Github className="w-6 h-6" />
              </a>
              <a href="mailto:dkvirthish@gmail.com" className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:bg-green-600 hover:text-white transition-all duration-300" aria-label="Email">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce" aria-hidden="true">
            <ChevronDown className="w-8 h-8 text-blue-600" />
          </div>
        </div>
      </section>

      
      <section id="about" className="min-h-screen bg-white py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16">
        <div className="max-w-7xl mx-auto fade-in-section">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">About Me</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border border-blue-200 shadow-lg">
                <h3 className="text-2xl font-semibold text-blue-900 mb-4">Executive Summary</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Passionate aspiring computational biologist pursuing a Bachelor's in Biotechnology at Lovely Professional University(Punjab, India), specializing in molecular modeling to advance drug discovery. 
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Expertise in protein-ligand docking (AutoDockFR and AutoDock Vina) for enzyme inhibitors, and molecular dynamics simulations (GROMACS) probing conformational dynamics and allosteric effects.Proficient in Molecular docking, sequence alignment (BLAST, Clustal Omega), phylogenetic analysis, and motif analysis.
                </p>
                <p className="text-gray-700 leading-relaxed">
                   Eager for research roles in biotech, targeting oncology therapies, antimicrobial resistance, genetic diseases and psychotic diseases. Blending analytical precision with collaborative innovation—let's simulate breakthroughs together.
                </p>
              </div>
              
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-6 border border-blue-300 shadow-md transform hover:scale-105 transition-transform">
                <div className="text-5xl font-bold text-blue-700 mb-2">7.88</div>
                <div className="text-gray-800 font-semibold">CGPA</div>
                <div className="text-sm text-gray-600">Academic Excellence</div>
              </div>
              <div className="bg-gradient-to-br from-purple-100 to-purple-50 rounded-2xl p-6 border border-purple-300 shadow-md transform hover:scale-105 transition-transform">
                <div className="text-5xl font-bold text-purple-700 mb-2">2</div>
                <div className="text-gray-800 font-semibold">Internships</div>
                <div className="text-sm text-gray-600">Real-world Experience</div>
              </div>
              <div className="bg-gradient-to-br from-green-100 to-green-50 rounded-2xl p-6 border border-green-300 shadow-md transform hover:scale-105 transition-transform">
                <div className="text-5xl font-bold text-green-700 mb-2">13</div>
                <div className="text-gray-800 font-semibold">Certifications</div>
                <div className="text-sm text-gray-600">Continuous Learning</div>
              </div>
              <div className="bg-gradient-to-br from-orange-100 to-orange-50 rounded-2xl p-6 border border-orange-300 shadow-md transform hover:scale-105 transition-transform">
                <div className="text-5xl font-bold text-orange-700 mb-2">5</div>
                <div className="text-gray-800 font-semibold">Webinars</div>
                <div className="text-sm text-gray-600">Professional Development</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="internships" className="min-h-screen bg-gray-50 py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16">
        <div className="max-w-7xl mx-auto fade-in-section">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Internships</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-blue-300 transform -translate-x-1/2" aria-hidden="true"></div>
            <div className="mb-16 md:flex md:justify-end md:items-center relative">
              <div className="md:w-5/12 md:pr-12">
                <div className="bg-white rounded-2xl p-8 border border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
                      Jun 2025 - Jul 2025
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-blue-900 mb-2">Research Intern</h3>
                  <p className="text-lg text-gray-700 font-medium mb-4">United Planters Association of Southern India (UPASI)</p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>Conducted comprehensive tea quality analysis using FSSR parameters including water extract, crude fiber content, total ash, and water-soluble ash determinations</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>Performed advanced biochemical analysis: catechins estimation, caffeine analysis, amino acid determination, carbohydrate quantification</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>Executed quality parameter testing for TF, TR, HPS, and TLC using spectrophotometric methods</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>Gained expertise in UV spectrophotometry, Kjeldahl protein analysis, DPPH assays, and Folin-Ciocalteu polyphenol estimation</span>
                    </li>
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-4">
                    <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">Analytical Chemistry</span>
                    <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-medium">Spectrophotometry</span>
                    <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">Quality Analysis</span>
                  </div>
                </div>
              </div>
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-blue-600 rounded-full border-4 border-white shadow-lg" aria-hidden="true"></div>
            </div>
            <div className="mb-16 md:flex md:justify-start md:items-center relative">
              <div className="md:w-5/12 md:pl-12 md:ml-auto">
                <div className="bg-white rounded-2xl p-8 border border-purple-200 shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-semibold text-purple-700 bg-purple-100 px-3 py-1 rounded-full">
                      Feb 2022 - Aug 2022
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-purple-900 mb-2">Community Development Intern</h3>
                  <p className="text-lg text-gray-700 font-medium mb-4">NAWA (Nilgiris Adivasi Welfare Association)</p>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">•</span>
                      <span>Partnered with ICMR laboratory setup to conduct genetic screening for blood disorders including sickle cell anemia and beta thalassemia</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">•</span>
                      <span>Collaborated with mobile medical units to strengthen disease surveillance in 8+ tribal communities</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">•</span>
                      <span>Led hygiene awareness campaigns to reduce disease prevalence (malaria, TB) in resource-limited areas</span>
                    </li>
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-4">
                    <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-medium">Genetic Screening</span>
                    <span className="text-xs bg-pink-100 text-pink-700 px-3 py-1 rounded-full font-medium">Community Health</span>
                    <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">Disease Surveillance</span>
                  </div>
                </div>
              </div>
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-purple-600 rounded-full border-4 border-white shadow-lg" aria-hidden="true"></div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="min-h-screen bg-white py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16">
        <div className="max-w-7xl mx-auto fade-in-section">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Projects</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl overflow-hidden border border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300">
  <div className="p-8">
    <div className="flex items-center justify-between mb-4">
      <span className="text-sm font-semibold text-blue-700 bg-blue-100 px-3 py-1 rounded-full">Oct 2022</span>
    </div>
    <h3 className="text-2xl font-bold text-blue-900 mb-3">Proximity Sensor Development Using Arduino</h3>
    <p className="text-gray-700 mb-4 leading-relaxed">
      Designed and built a functional proximity sensor system using Arduino, IR LEDs, and photodiodes to detect object presence and measure distance through IR light reflection.
    </p>
    <div className="space-y-2 text-sm text-gray-700 mb-6">
      <p className="flex items-start">
        <span className="text-blue-600 mr-2">✓</span>
        Developed integrated circuit design ensuring seamless system interaction
      </p>
      <p className="flex items-start">
        <span className="text-blue-600 mr-2">✓</span>
        Programmed and debugged Arduino code for accurate proximity measurements
      </p>
      <p className="flex items-start">
        <span className="text-blue-600 mr-2">✓</span>
        Calibrated sensor system by optimizing IR LED intensity and sensitivity
      </p>
    </div>
    <div className="flex flex-wrap gap-2 mb-6">
      <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full border border-blue-300 font-medium">Arduino</span>
      <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full border border-green-300 font-medium">IR LEDs</span>
      <span className="text-xs bg-purple-100 text-purple-700 px-3 py-1 rounded-full border border-purple-300 font-medium">Photodiode</span>
      <span className="text-xs bg-pink-100 text-pink-700 px-3 py-1 rounded-full border border-pink-300 font-medium">Circuit Design</span>
    </div>
    {/* Removed the buttons here */}
  </div>
</div>

            
            <div className="bg-gray-50 rounded-2xl overflow-hidden border-2 border-dashed border-gray-300">
              <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                
                <h3 className="text-2xl font-bold text-gray-600 mb-3"> Current Project</h3>
                <p className="text-gray-500 max-w-sm">
                  In Silico Screening of Anti-Malarial Leads Targeting PfLDH
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="min-h-screen bg-gray-50 py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16">
        <div className="max-w-7xl mx-auto fade-in-section">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Skills & Expertise</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((category) => (
              <div key={category.title} className={`bg-white rounded-2xl p-8 border border-${category.color}-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2`}>
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 bg-${category.color}-100 rounded-lg flex items-center justify-center mr-4`}>
                    <span className="text-2xl">{category.icon}</span>
                  </div>
                  <h3 className={`text-2xl font-bold text-${category.color}-900`}>{category.title}</h3>
                </div>
                <div className="space-y-2 text-sm text-gray-700">
                  {category.skills.map((skill) => (
                    <div key={skill} className="flex items-center bg-gray-50 rounded-lg p-2 border border-gray-200">
                      <span className={`text-${category.color}-600 mr-2`}>•</span>
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="certifications" className="min-h-screen bg-white py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16">
        <div className="max-w-7xl mx-auto fade-in-section">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Certifications</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, index) => (
              <div 
                key={index} 
                onClick={() => setSelectedCert(cert)}
                onKeyPress={(e) => e.key === 'Enter' && setSelectedCert(cert)}
                tabIndex={0}
                role="button"
                aria-label={`View ${cert.title} certificate`}
                className="relative bg-white rounded-2xl p-6 border border-gray-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <div className="absolute top-4 right-4 w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">{cert.icon}</span>
                </div>
                <div className="w-16 h-16 bg-gradient-to-br from-gray-100 to-gray-50 rounded-full flex items-center justify-center mb-4 border-4 border-white shadow-md">
                  <span className="text-2xl">🏆</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{cert.title}</h3>
                <p className="text-gray-600 text-sm mb-3 font-medium">{cert.org}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-blue-700 bg-blue-100 px-3 py-1 rounded-full">{cert.date}</span>
                  <span className="text-xs text-gray-500">Verified ✓</span>
                </div>
                <div className="mt-4 text-center">
                  <span className="text-sm text-blue-600 font-semibold">Click to view certificate →</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16">
            <h3 className="text-3xl font-bold text-center mb-8 text-gray-900">Professional Development Webinars</h3>
            <div className="grid md:grid-cols-2 gap-6">
  {webinars.map((webinar, index) => {
    const colorList = [
      "bg-blue-100",
      "bg-purple-100",
      "bg-green-100",
      "bg-pink-100",
      "bg-orange-100",
      "bg-teal-100"
    ];
    const color = colorList[index % colorList.length];
    return (
      <div
        key={index}
        className={`${color} rounded-xl p-6 border border-gray-200 hover:shadow-md transition-all duration-300`}
      >
        <div className="flex items-start justify-between mb-3">
          <h4 className="text-lg font-semibold text-gray-900 flex-1">{webinar.title}</h4>
          <span className="text-xs font-semibold text-blue-700 bg-blue-100 px-2 py-1 rounded-full ml-2">
            {webinar.date}
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {webinar.topics.map((topic, i) => (
            <span
              key={i}
              className="text-xs bg-white text-gray-700 px-2 py-1 rounded-full border border-gray-300"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>
    );
  })}
</div>

          </div>
        </div>
      </section>

      <section id="education" className="min-h-screen bg-gray-50 py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16">
        <div className="max-w-7xl mx-auto fade-in-section">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Education</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>
          <div className="max-w-4xl mx-auto space-y-8">
            {education.map((edu, idx) => (
              <div key={idx} className={`bg-white rounded-2xl p-8 border border-${edu.color}-200 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <div className={`w-16 h-16 bg-${edu.color}-100 rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <span className="text-3xl">{edu.icon}</span>
                    </div>
                    <div>
                      <h3 className={`text-2xl font-bold text-${edu.color}-900 mb-1`}>{edu.title}</h3>
                      <p className="text-lg text-gray-700 font-medium">{edu.org}</p>
                      <p className="text-gray-600">{edu.location}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block text-sm font-semibold text-${edu.color}-700 bg-${edu.color}-100 px-4 py-2 rounded-full mb-2`}>{edu.date}</span>
                    <div className={`text-3xl font-bold text-${edu.color}-700`}>{edu.grade}</div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {edu.tags.map((tag, i) => (
                    <span key={i} className={`text-xs bg-${edu.color}-100 text-${edu.color}-700 px-3 py-1 rounded-full border border-${edu.color}-300 font-medium`}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="min-h-screen bg-white py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16">
        <div className="max-w-7xl mx-auto fade-in-section">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Get In Touch</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
            <p className="text-gray-600 mt-4 text-lg">Let's collaborate and create something amazing together!</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200 shadow-lg">
              <h3 className="text-2xl font-bold text-blue-900 mb-6">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div>
                  <label htmlFor="name" className="block text-gray-700 mb-2 font-semibold">Your Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className={`w-full bg-white border ${formErrors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-3 text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all`}
                    aria-invalid={!!formErrors.name}
                    aria-describedby={formErrors.name ? 'name-error' : undefined}
                  />
                  {formErrors.name && <p id="name-error" className="text-red-500 text-sm mt-1">{formErrors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-700 mb-2 font-semibold">Your Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    className={`w-full bg-white border ${formErrors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-3 text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all`}
                    aria-invalid={!!formErrors.email}
                    aria-describedby={formErrors.email ? 'email-error' : undefined}
                  />
                  {formErrors.email && <p id="email-error" className="text-red-500 text-sm mt-1">{formErrors.email}</p>}
                </div>
                <div>
                  <label htmlFor="subject" className="block text-gray-700 mb-2 font-semibold">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Collaboration Opportunity"
                    className={`w-full bg-white border ${formErrors.subject ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-3 text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all`}
                    aria-invalid={!!formErrors.subject}
                    aria-describedby={formErrors.subject ? 'subject-error' : undefined}
                  />
                  {formErrors.subject && <p id="subject-error" className="text-red-500 text-sm mt-1">{formErrors.subject}</p>}
                </div>
                <div>
                  <label htmlFor="message" className="block text-gray-700 mb-2 font-semibold">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="5"
                    placeholder="Tell me about your project or inquiry..."
                    className={`w-full bg-white border ${formErrors.message ? 'border-red-500' : 'border-gray-300'} rounded-lg px-4 py-3 text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 transition-all resize-none`}
                    aria-invalid={!!formErrors.message}
                    aria-describedby={formErrors.message ? 'message-error' : undefined}
                  ></textarea>
                  {formErrors.message && <p id="message-error" className="text-red-500 text-sm mt-1">{formErrors.message}</p>}
                </div>
                <button type="submit" className="w-full py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 hover:shadow-lg">Send Message ✉️</button>
              </form>
            </div>
            <div className="space-y-6">
              {contactInfo.map((contact, idx) => (
                <div key={idx} className={`bg-gray-50 rounded-2xl p-6 border border-${contact.color}-200 shadow-lg hover:shadow-xl transition-all duration-300`}>
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 bg-${contact.color}-100 rounded-lg flex items-center justify-center`}>
                      {typeof contact.icon === 'string' ? <span className="text-2xl">{contact.icon}</span> : contact.icon}
                    </div>
                    <div>
                      <h4 className={`text-lg font-semibold text-${contact.color}-900`}>{contact.title}</h4>
                      <p className="text-gray-600 text-sm">{contact.desc}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {contact.content.map((item, i) => (
                      <p key={i} className="text-gray-700 font-medium">{item}</p>
                    ))}
                  </div>
                </div>
              ))}
              <div className="bg-gray-50 rounded-2xl p-6 border border-orange-200 shadow-lg">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">🌐</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-orange-900">Social Media</h4>
                    <p className="text-gray-600 text-sm">Connect with me online</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <a href="https://www.linkedin.com/in/virthish-dk" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-sm border border-gray-200" aria-label="LinkedIn">
                    <Linkedin className="w-5 h-5" />
                    <span className="text-sm font-medium">LinkedIn</span>
                  </a>
                  <a href="https://github.com/dkvirthish-ship-it" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg hover:bg-gray-800 hover:text-white transition-all duration-300 shadow-sm border border-gray-200" aria-label="GitHub">
                    <Github className="w-5 h-5" />
                    <span className="text-sm font-medium">GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-100 py-8 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-2xl font-bold text-blue-900 mb-2">DK VIRTHISH</p>
              <p className="text-gray-600 text-sm font-medium">Aspiring Computational Biologist | Bridging Biology and Technology</p>
            </div>
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/in/virthish-dk" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-md border border-gray-200" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="https://github.com/dkvirthish-ship-it" target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-full hover:bg-gray-800 hover:text-white transition-all duration-300 shadow-md border border-gray-200" aria-label="GitHub">
                <Github className="w-5 h-5" />
              </a>
              <a href="mailto:dkvirthish@gmail.com" className="p-3 bg-white rounded-full hover:bg-green-600 hover:text-white transition-all duration-300 shadow-md border border-gray-200" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <p className="text-gray-500 text-sm">© 2025 DK Virthish. All rights reserved. | Designed with 💙 and ⚛️</p>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="mt-4 text-blue-600 hover:text-blue-700 transition-colors text-sm font-semibold">
              ↑ Back to Top
            </button>
          </div>
        </div>
      </footer>

      {selectedCert && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" 
          onClick={() => setSelectedCert(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="modal-content relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button 
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-gray-100 hover:bg-red-500 hover:text-white rounded-full transition-all duration-300"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl">{selectedCert.icon}</span>
                </div>
                <div className="flex-1">
                  <h3 id="modal-title" className="text-3xl font-bold text-gray-900 mb-2">{selectedCert.title}</h3>
                  <p className="text-lg text-gray-700 font-medium">{selectedCert.org}</p>
                  <p className="text-sm text-gray-600 mt-1">Issued: {selectedCert.date}</p>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                {selectedCert.image.endsWith('.pdf') ? (
                  <iframe 
                    src={selectedCert.image} 
                    className="w-full h-96 rounded-lg border-2 border-blue-200"
                    title={`${selectedCert.title} certificate`}
                  />
                ) : (
                  <img 
                    src={selectedCert.image} 
                    alt={`${selectedCert.title} certificate`}
                    className="w-full rounded-lg border-2 border-blue-200"
                    loading="lazy"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                )}
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg hidden items-center justify-center border-2 border-blue-200">
                  <div className="text-center">
                    <div className="text-6xl mb-4">📜</div>
                    <p className="text-gray-700 font-medium">Certificate Image Not Found</p>
                    <p className="text-sm text-gray-500 mt-2">Looking for:<br/><code className="bg-white px-2 py-1 rounded">{selectedCert.image}</code></p>
                  </div>
                </div>
              </div>

              {selectedCert.verify && (
                <div className="flex gap-4">
                  <a 
                    href={selectedCert.verify.startsWith('http') ? selectedCert.verify : `https://www.google.com/search?q=${selectedCert.verify}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 bg-blue-600 text-white text-center font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <ExternalLink size={16} />
                    Verify Certificate
                  </a>
                  <button 
                    onClick={() => setSelectedCert(null)}
                    className="px-8 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        .fade-in-section {
          opacity: 0;
          transform: translateY(20px);
          animation: fade-in 0.8s ease-out forwards;
        }

        /* Add this to your existing styles */
        .scroll-mt-16 {
          scroll-margin-top: 4rem; /* 64px */
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </div>
  );
};

export default PortfolioWebsite;