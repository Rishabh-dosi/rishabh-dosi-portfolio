export default function Home() {
  const projects = [
    {
      title: 'AI-Powered Charity Platform',
      description:
        'Built a scalable fundraising and beneficiary management platform using MERN Stack, Zoho CRM, and payment gateway integrations.',
      tech: ['React', 'Node.js', 'MongoDB', 'Zoho API'],
    },
    {
      title: 'Shipment Management System',
      description:
        'Integrated FedEx, UPS, Stripe, inventory management, and PostgreSQL to automate enterprise shipment workflows.',
      tech: ['NestJS', 'PostgreSQL', 'Stripe', 'FedEx API'],
    },
    {
      title: 'Live Betting Application',
      description:
        'Created a real-time sports prediction and wallet-based betting platform with role-based access and live match updates.',
      tech: ['React', 'NestJS', 'Socket.io', 'PostgreSQL'],
    },
  ];

  const skills = [
    'React.js',
    'Next.js',
    'Node.js',
    'NestJS',
    'MongoDB',
    'PostgreSQL',
    'TypeScript',
    'Redux Toolkit',
    'Zoho APIs',
    'Docker',
    'AWS',
    'Tailwind CSS',
  ];

  return (
    <div className="bg-black text-white overflow-x-hidden scroll-smooth">
      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/30 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-widest">
            RISHABH<span className="text-cyan-400">.</span>
          </h1>

          <nav className="hidden md:flex gap-8 text-sm uppercase tracking-wider">
            <a href="#home" className="hover:text-cyan-400 transition">Home</a>
            <a href="#about" className="hover:text-cyan-400 transition">About</a>
            <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
            <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center bg-fixed"
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 text-center px-6 max-w-5xl">
          <p className="uppercase tracking-[8px] text-cyan-400 mb-5 text-sm">
            Full Stack Developer
          </p>

          <h1 className="text-5xl md:text-8xl font-black leading-tight mb-6">
            Building Modern
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Digital Experiences
            </span>
          </h1>

          <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            MERN Stack & Backend Engineer specializing in scalable web applications,
            enterprise systems, APIs, and modern UI experiences.
          </p>

          <div className="mt-10 flex flex-wrap gap-5 justify-center">
            <a
              href="#projects"
              className="px-8 py-4 rounded-full bg-cyan-500 hover:bg-cyan-400 transition text-black font-semibold shadow-2xl shadow-cyan-500/30"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-8 py-4 rounded-full border border-white/20 hover:bg-white/10 transition"
            >
              Hire Me
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-black to-zinc-900">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
          {[
            ['20+', 'Projects Completed'],
            ['3+', 'Years Experience'],
            ['10+', 'Technologies Mastered'],
          ].map((item, i) => (
            <div
              key={i}
              className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-10 text-center hover:scale-105 transition duration-300"
            >
              <h2 className="text-5xl font-black text-cyan-400 mb-3">{item[0]}</h2>
              <p className="text-gray-300 text-lg">{item[1]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="relative py-32 bg-[url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2070&auto=format&fit=crop')] bg-fixed bg-cover bg-center"
      >
        <div className="absolute inset-0 bg-black/80"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[6px] text-cyan-400 mb-4">About Me</p>
            <h2 className="text-5xl font-black mb-8 leading-tight">
              Creating High-Performance
              <span className="text-cyan-400"> Software Solutions</span>
            </h2>

            <p className="text-gray-300 leading-loose text-lg mb-6">
              I am a passionate Full Stack Software Developer focused on building scalable,
              secure, and high-performance applications. My expertise includes frontend,
              backend, APIs, cloud integrations, and enterprise-grade architectures.
            </p>

            <p className="text-gray-400 leading-loose text-lg">
              I help startups and businesses transform ideas into modern digital products
              with clean UI, optimized performance, and scalable systems.
            </p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-20 rounded-full"></div>

            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] p-10 space-y-6 shadow-2xl">
              {[
                'Enterprise Web Applications',
                'API Integrations & Automation',
                'Scalable Backend Systems',
                'Modern Responsive UI/UX',
                'Payment Gateway Integrations',
                'Cloud Deployment & DevOps',
              ].map((service, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-black/30 border border-white/5"
                >
                  <div className="w-4 h-4 rounded-full bg-cyan-400"></div>
                  <p className="text-lg">{service}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <p className="uppercase tracking-[6px] text-cyan-400 mb-4">Technical Skills</p>
            <h2 className="text-5xl font-black">Technologies I Work With</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skills.map((skill, i) => (
              <div
                key={i}
                className="group p-8 rounded-3xl bg-gradient-to-br from-zinc-900 to-black border border-white/10 hover:border-cyan-400 hover:-translate-y-2 transition duration-300"
              >
                <div className="h-full flex items-center justify-center">
                  <h3 className="text-xl font-semibold group-hover:text-cyan-400 transition text-center">
                    {skill}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="relative py-32 bg-[url('https://images.unsplash.com/photo-1516321165247-4aa89a48be28?q=80&w=2070&auto=format&fit=crop')] bg-fixed bg-cover bg-center"
      >
        <div className="absolute inset-0 bg-black/85"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <p className="uppercase tracking-[6px] text-cyan-400 mb-4">Portfolio</p>
            <h2 className="text-5xl font-black">Featured Projects</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <div
                key={i}
                className="group rounded-[32px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl hover:-translate-y-3 transition duration-500 shadow-2xl"
              >
                <div className="h-56 bg-gradient-to-br from-cyan-500/30 to-blue-700/30 flex items-center justify-center text-4xl font-black">
                  0{i + 1}
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-400 transition">
                    {project.title}
                  </h3>

                  <p className="text-gray-300 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {project.tech.map((tech, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 rounded-full text-sm bg-cyan-500/10 border border-cyan-500/20 text-cyan-300"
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

      {/* Testimonials */}
      <section className="py-32 bg-black">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="uppercase tracking-[6px] text-cyan-400 mb-4">Client Feedback</p>
          <h2 className="text-5xl font-black mb-20">What Clients Say</h2>

          <div className="grid md:grid-cols-2 gap-10">
            {[
              'Delivered a highly scalable platform with exceptional performance and modern UI.',
              'Excellent backend architecture and API integration expertise. Highly recommended.',
            ].map((review, i) => (
              <div
                key={i}
                className="rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-10"
              >
                <p className="text-xl text-gray-300 leading-loose">“{review}”</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="relative py-32 bg-[url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-fixed bg-center"
      >
        <div className="absolute inset-0 bg-black/85"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="uppercase tracking-[6px] text-cyan-400 mb-4">Contact Me</p>
            <h2 className="text-5xl font-black leading-tight mb-8">
              Let's Build Something
              <span className="text-cyan-400"> Amazing Together</span>
            </h2>

            <p className="text-gray-300 text-lg leading-loose mb-10">
              Looking for a Full Stack Developer for your startup, enterprise project,
              SaaS platform, or custom software solution? Let’s connect.
            </p>

            <div className="space-y-5 text-lg">
              <p>📍 Indore, India</p>
              <p>📧 rishabh3dosi@gmail.com</p>
              <p>📱 +91 8319873365</p>
            </div>
          </div>

          <form className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-[40px] p-10 space-y-6 shadow-2xl">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-2xl bg-black/40 border border-white/10 outline-none focus:border-cyan-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-2xl bg-black/40 border border-white/10 outline-none focus:border-cyan-400"
            />

            <textarea
              rows={5}
              placeholder="Tell me about your project"
              className="w-full p-4 rounded-2xl bg-black/40 border border-white/10 outline-none focus:border-cyan-400"
            ></textarea>

            <button className="w-full py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 transition text-black font-bold text-lg shadow-lg shadow-cyan-500/30">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center bg-black text-gray-400">
        <p>© 2026 Rishabh Dosi — Full Stack Software Developer</p>
      </footer>
    </div>
  );
}
