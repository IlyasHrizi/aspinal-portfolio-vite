import React, { useState } from 'react';
import { Menu, X, Mail, Phone, Linkedin, Github, Code, Palette, Zap, Users, Award, ChevronRight } from 'lucide-react';

export default function AspinalPortfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  const projects = [
    { id: 1, title: 'E-Commerce Platform', category: 'web', image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop', client: 'TechMart', year: '2024' },
    { id: 2, title: 'Brand Identity Design', category: 'design', image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop', client: 'Bloom Co.', year: '2024' },
    { id: 3, title: 'Mobile Banking App', category: 'mobile', image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop', client: 'FinanceHub', year: '2023' },
    { id: 4, title: 'SaaS Dashboard', category: 'web', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop', client: 'DataFlow', year: '2024' },
    { id: 5, title: 'Minimalist Logo Suite', category: 'design', image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&h=600&fit=crop', client: 'Various', year: '2023' },
    { id: 6, title: 'Fitness Tracking App', category: 'mobile', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop', client: 'FitLife', year: '2024' }
  ];

  const filteredProjects = activeTab === 'all' ? projects : projects.filter(p => p.category === activeTab);

  const skills = [
    { name: 'React & Next.js', level: 95 },
    { name: 'UI/UX Design', level: 90 },
    { name: 'Node.js & APIs', level: 88 },
    { name: 'Mobile Development', level: 85 },
    { name: 'Brand Design', level: 92 },
    { name: 'Cloud & DevOps', level: 80 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center font-bold text-xl">
                A
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Aspinal
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="hover:text-purple-400 transition">Home</a>
              <a href="#about" className="hover:text-purple-400 transition">About</a>
              <a href="#work" className="hover:text-purple-400 transition">Work</a>
              <a href="#skills" className="hover:text-purple-400 transition">Skills</a>
              <a href="#contact" className="hover:text-purple-400 transition">Contact</a>
            </div>

            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-t border-purple-500/20">
            <div className="px-4 py-4 space-y-3">
              <a href="#home" className="block hover:text-purple-400 transition">Home</a>
              <a href="#about" className="block hover:text-purple-400 transition">About</a>
              <a href="#work" className="block hover:text-purple-400 transition">Work</a>
              <a href="#skills" className="block hover:text-purple-400 transition">Skills</a>
              <a href="#contact" className="block hover:text-purple-400 transition">Contact</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                We Create
                <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
                  Digital Magic
                </span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Two passionate freelancers crafting exceptional web experiences, stunning designs, and innovative solutions for forward-thinking clients.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#work" className="bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-3 rounded-full font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition transform hover:-translate-y-1">
                  View Our Work
                </a>
                <a href="#contact" className="border-2 border-purple-400 px-8 py-3 rounded-full font-semibold hover:bg-purple-400/10 transition">
                  Get In Touch
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-3xl backdrop-blur-sm border border-purple-500/30 flex items-center justify-center">
                <div className="text-center">
                  <Code className="w-20 h-20 mx-auto mb-4 text-purple-400" />
                  <Palette className="w-16 h-16 mx-auto text-pink-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Meet The Team</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-purple-900/30 to-slate-900/30 p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/40 transition">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mb-6 flex items-center justify-center text-3xl font-bold">
                AK
              </div>
              <h3 className="text-2xl font-bold mb-2">Alex Kim</h3>
              <p className="text-purple-400 mb-4">Full Stack Developer</p>
              <p className="text-gray-300 mb-6">
                Specialized in building scalable web applications with React, Node.js, and modern cloud technologies. 5+ years of experience delivering high-performance solutions.
              </p>
              <div className="flex gap-4">
                <Linkedin className="w-5 h-5 text-purple-400 hover:text-purple-300 cursor-pointer" />
                <Github className="w-5 h-5 text-purple-400 hover:text-purple-300 cursor-pointer" />
                <Mail className="w-5 h-5 text-purple-400 hover:text-purple-300 cursor-pointer" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-pink-900/30 to-slate-900/30 p-8 rounded-2xl border border-pink-500/20 hover:border-pink-500/40 transition">
              <div className="w-24 h-24 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full mb-6 flex items-center justify-center text-3xl font-bold">
                SM
              </div>
              <h3 className="text-2xl font-bold mb-2">Sarah Martinez</h3>
              <p className="text-pink-400 mb-4">Creative Designer</p>
              <p className="text-gray-300 mb-6">
                Crafting beautiful and intuitive user experiences with a focus on brand identity and visual storytelling. 6+ years turning ideas into stunning designs.
              </p>
              <div className="flex gap-4">
                <Linkedin className="w-5 h-5 text-pink-400 hover:text-pink-300 cursor-pointer" />
                <Github className="w-5 h-5 text-pink-400 hover:text-pink-300 cursor-pointer" />
                <Mail className="w-5 h-5 text-pink-400 hover:text-pink-300 cursor-pointer" />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-purple-400" />
              </div>
              <h4 className="text-xl font-bold mb-2">Fast Delivery</h4>
              <p className="text-gray-400">Quick turnaround without compromising quality</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-pink-400" />
              </div>
              <h4 className="text-xl font-bold mb-2">Client-Focused</h4>
              <p className="text-gray-400">Your vision is our mission</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-purple-400" />
              </div>
              <h4 className="text-xl font-bold mb-2">Award-Winning</h4>
              <p className="text-gray-400">Recognized excellence in design and development</p>
            </div>
          </div>
        </div>
      </section>

      {/* Work Section */}
      <section id="work" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Our Work</h2>
          <p className="text-gray-400 text-center mb-12">A selection of our recent projects</p>

          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            <button 
              onClick={() => setActiveTab('all')}
              className={`px-6 py-2 rounded-full transition ${activeTab === 'all' ? 'bg-purple-500 text-white' : 'bg-slate-800 hover:bg-slate-700'}`}
            >
              All Projects
            </button>
            <button 
              onClick={() => setActiveTab('web')}
              className={`px-6 py-2 rounded-full transition ${activeTab === 'web' ? 'bg-purple-500 text-white' : 'bg-slate-800 hover:bg-slate-700'}`}
            >
              Web Development
            </button>
            <button 
              onClick={() => setActiveTab('design')}
              className={`px-6 py-2 rounded-full transition ${activeTab === 'design' ? 'bg-purple-500 text-white' : 'bg-slate-800 hover:bg-slate-700'}`}
            >
              Design
            </button>
            <button 
              onClick={() => setActiveTab('mobile')}
              className={`px-6 py-2 rounded-full transition ${activeTab === 'mobile' ? 'bg-purple-500 text-white' : 'bg-slate-800 hover:bg-slate-700'}`}
            >
              Mobile Apps
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl mb-4">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/90 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-6">
                    <ChevronRight className="text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition">{project.title}</h3>
                <p className="text-gray-400 text-sm">{project.client} • {project.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-center">Our Expertise</h2>
          <p className="text-gray-400 text-center mb-12">Technologies and skills we master</p>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold">{skill.name}</span>
                  <span className="text-purple-400">{skill.level}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-gray-400 mb-12 text-xl">
            Have a project in mind? We'd love to hear from you.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-slate-900/50 p-6 rounded-xl border border-purple-500/20">
              <Mail className="w-8 h-8 text-purple-400 mx-auto mb-3" />
              <h3 className="font-bold mb-2">Email</h3>
              <p className="text-gray-400">hello@aspinal.dev</p>
            </div>
            <div className="bg-slate-900/50 p-6 rounded-xl border border-purple-500/20">
              <Phone className="w-8 h-8 text-pink-400 mx-auto mb-3" />
              <h3 className="font-bold mb-2">Phone</h3>
              <p className="text-gray-400">+1 (555) 123-4567</p>
            </div>
            <div className="bg-slate-900/50 p-6 rounded-xl border border-purple-500/20">
              <Linkedin className="w-8 h-8 text-purple-400 mx-auto mb-3" />
              <h3 className="font-bold mb-2">LinkedIn</h3>
              <p className="text-gray-400">@aspinalstudio</p>
            </div>
          </div>

          <a href="mailto:hello@aspinal.dev" className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 px-12 py-4 rounded-full font-semibold text-lg hover:shadow-lg hover:shadow-purple-500/50 transition transform hover:-translate-y-1">
            Start Your Project
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-purple-500/20 bg-slate-900/50">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>&copy; 2024 Aspinal. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}