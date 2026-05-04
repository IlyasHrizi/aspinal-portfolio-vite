import { useState } from 'react';
import { Menu, X, Mail, Phone, Linkedin, Github, Code, Palette, Zap, Users, Award, ChevronRight } from 'lucide-react';

function App() {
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
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-stone-900 to-zinc-900 text-white">
      {/* Navigation */}
      <nav className="fixed w-full bg-zinc-900/80 backdrop-blur-md z-50 border-b border-yellow-600/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-[#D9BF77] to-[#B89F5A] rounded-lg flex items-center justify-center font-bold text-xl text-black">
                A
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-[#D9BF77] to-[#E6D59B] bg-clip-text text-transparent">
                Aspinal
              </span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              {['Home','About','Work','Skills','Contact'].map(link=>(
                <a key={link} href={`#${link.toLowerCase()}`} className="hover:text-[#D9BF77] transition">{link}</a>
              ))}
            </div>

            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-zinc-900 border-t border-yellow-600/20">
            <div className="px-4 py-4 space-y-3">
              {['Home','About','Work','Skills','Contact'].map(link=>(
                <a key={link} href={`#${link.toLowerCase()}`} className="block hover:text-[#D9BF77] transition">{link}</a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              We Create
              <span className="block bg-gradient-to-r from-[#D9BF77] via-[#E6D59B] to-[#D9BF77] bg-clip-text text-transparent">
                Digital Magic
              </span>
            </h1>
            <p className="text-xl text-gray-300 mb-8">
              Two passionate freelancers crafting exceptional web experiences, stunning designs, and innovative solutions for forward-thinking clients.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#work" className="bg-gradient-to-r from-[#D9BF77] to-[#B89F5A] px-8 py-3 rounded-full font-semibold text-black hover:shadow-lg hover:shadow-[#D9BF77]/40 transition transform hover:-translate-y-1">
                View Our Work
              </a>
              <a href="#contact" className="border-2 border-[#D9BF77] px-8 py-3 rounded-full font-semibold hover:bg-[#D9BF77]/10 transition">
                Get In Touch
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="w-full h-96 bg-gradient-to-br from-[#D9BF77]/10 to-[#B89F5A]/10 rounded-3xl backdrop-blur-sm border border-[#D9BF77]/30 flex items-center justify-center">
              <div className="text-center">
                <Code className="w-20 h-20 mx-auto mb-4 text-[#D9BF77]" />
                <Palette className="w-16 h-16 mx-auto text-[#E6D59B]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-[#D9BF77]">Meet The Team</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-[#D9BF77]/10 to-zinc-900/30 p-8 rounded-2xl border border-[#D9BF77]/30 hover:border-[#D9BF77]/50 transition">
              <div className="w-24 h-24 bg-gradient-to-br from-[#D9BF77] to-[#B89F5A] rounded-full mb-6 flex items-center justify-center text-3xl font-bold text-black">
                AK
              </div>
              <h3 className="text-2xl font-bold mb-2">Alex Kim</h3>
              <p className="text-[#D9BF77] mb-4">Full Stack Developer</p>
              <p className="text-gray-300 mb-6">
                Specialized in building scalable web applications with React, Node.js, and modern cloud technologies.
              </p>
              <div className="flex gap-4">
                <Linkedin className="w-5 h-5 text-[#D9BF77] hover:text-[#E6D59B] cursor-pointer" />
                <Github className="w-5 h-5 text-[#D9BF77] hover:text-[#E6D59B] cursor-pointer" />
                <Mail className="w-5 h-5 text-[#D9BF77] hover:text-[#E6D59B] cursor-pointer" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#E6D59B]/10 to-zinc-900/30 p-8 rounded-2xl border border-[#D9BF77]/30 hover:border-[#E6D59B]/50 transition">
              <div className="w-24 h-24 bg-gradient-to-br from-[#E6D59B] to-[#B89F5A] rounded-full mb-6 flex items-center justify-center text-3xl font-bold text-black">
                SM
              </div>
              <h3 className="text-2xl font-bold mb-2">Sarah Martinez</h3>
              <p className="text-[#E6D59B] mb-4">Creative Designer</p>
              <p className="text-gray-300 mb-6">
                Crafting beautiful and intuitive user experiences with a focus on brand identity and visual storytelling.
              </p>
              <div className="flex gap-4">
                <Linkedin className="w-5 h-5 text-[#D9BF77] hover:text-[#E6D59B] cursor-pointer" />
                <Github className="w-5 h-5 text-[#D9BF77] hover:text-[#E6D59B] cursor-pointer" />
                <Mail className="w-5 h-5 text-[#D9BF77] hover:text-[#E6D59B] cursor-pointer" />
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16 text-center">
            <div>
              <div className="w-16 h-16 bg-[#D9BF77]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-[#D9BF77]" />
              </div>
              <h4 className="text-xl font-bold mb-2">Fast Delivery</h4>
              <p className="text-gray-400">Quick turnaround without compromising quality</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-[#E6D59B]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-[#E6D59B]" />
              </div>
              <h4 className="text-xl font-bold mb-2">Client-Focused</h4>
              <p className="text-gray-400">Your vision is our mission</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-[#B89F5A]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-[#B89F5A]" />
              </div>
              <h4 className="text-xl font-bold mb-2">Award-Winning</h4>
              <p className="text-gray-400">Recognized excellence in design and development</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
