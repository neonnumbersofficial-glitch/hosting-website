import { Link } from 'react-router-dom'
import { LogIn, Rocket, MessageCircle, Shield, Zap, Bot, Server, Globe, Lock, Terminal, ArrowRight } from 'lucide-react'
import MatrixRain from '@/components/MatrixRain'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white relative overflow-hidden">
      <MatrixRain />

      {/* Navbar */}
      <nav className="relative z-20 flex items-center justify-between px-6 py-4 border-b border-white/5 backdrop-blur-xl bg-black/30 sticky top-0">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 via-blue-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/30">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight">NE-HOST</span>
          <span className="text-[10px] bg-blue-600/20 text-blue-400 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Pro</span>
        </div>
        <Link
          to="/login"
          className="group flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl transition-all hover:shadow-lg hover:shadow-blue-600/30 hover:-translate-y-0.5"
        >
          <LogIn className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          Login
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-24 pb-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Python Bot Hosting Infrastructure
        </div>
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight mb-6 leading-tight">
          Next Gen{' '}
          <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">Python Bot</span>
          <br />
          Infrastructure
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed">
          Deploy, scale and manage your Telegram, Discord, and Python projects with elite-level security and speed. Upload ZIP and go live in seconds.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/signup"
            className="group flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl transition-all hover:shadow-2xl hover:shadow-blue-600/30 hover:-translate-y-1"
          >
            <Rocket className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
            Get Started Free
            <ArrowRight className="w-4 h-4 opacity-0 -ml-2 group-hover:opacity-100 group-hover:ml-0 transition-all" />
          </Link>
          <a
            href="https://t.me/shihab23"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-2xl transition-all border border-white/10 hover:border-white/20"
          >
            <MessageCircle className="w-5 h-5" />
            Admin Contact
          </a>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative z-10 px-6 py-8">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Active Bots', value: '2,400+', icon: Bot },
            { label: 'Uptime', value: '99.9%', icon: Shield },
            { label: 'Servers', value: '12', icon: Server },
            { label: 'Users', value: '1,800+', icon: Globe },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 text-center hover:border-blue-500/20 transition-all group">
              <stat.icon className="w-5 h-5 text-blue-500 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-2xl font-bold text-white">{stat.value}</p>
              <p className="text-gray-500 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for Python Bots</h2>
            <p className="text-gray-400 max-w-xl mx-auto">Everything you need to host and manage your Python projects at scale</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="group bg-gradient-to-br from-white/[0.03] to-white/[0.01] hover:from-blue-500/5 hover:to-cyan-500/5 border border-white/5 hover:border-blue-500/20 rounded-3xl p-8 transition-all duration-500 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Terminal className="w-7 h-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Python Optimized</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Built specifically for Python bots with automatic dependency handling via requirements.txt, instant crash recovery, and process monitoring.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-white/[0.03] to-white/[0.01] hover:from-blue-500/5 hover:to-cyan-500/5 border border-white/5 hover:border-blue-500/20 rounded-3xl p-8 transition-all duration-500 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Zap className="w-7 h-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">Turbo Resources</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Experience the power of NVMe SSDs and dedicated RAM for lag-free execution of every bot command. Auto-scaling when you need it.
              </p>
            </div>

            <div className="group bg-gradient-to-br from-white/[0.03] to-white/[0.01] hover:from-blue-500/5 hover:to-cyan-500/5 border border-white/5 hover:border-blue-500/20 rounded-3xl p-8 transition-all duration-500 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Lock className="w-7 h-7 text-blue-500" />
              </div>
              <h3 className="text-xl font-bold mb-3">DDoS Protection</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Layer 7 security shield ensures your bots remain reachable even during large-scale network floods. SSL included on all instances.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Deploy in 3 Steps</h2>
            <p className="text-gray-400 max-w-xl mx-auto">From ZIP file to live bot in under 60 seconds</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Upload ZIP', desc: 'Package your Python bot with requirements.txt and upload as a ZIP file.' },
              { step: '02', title: 'Configure', desc: 'Set environment variables, choose Python version, and configure restart policy.' },
              { step: '03', title: 'Go Live', desc: 'Hit deploy and your bot goes live instantly with real-time logs and monitoring.' },
            ].map((item) => (
              <div key={item.step} className="relative text-center">
                <span className="text-6xl font-black text-white/5">{item.step}</span>
                <h3 className="text-lg font-bold -mt-4 mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 rounded-3xl blur-3xl" />
          <div className="relative bg-white/[0.02] border border-white/5 rounded-3xl p-12 text-center backdrop-blur-sm">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Deploy Your Bot?</h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Join thousands of developers hosting their Python bots on NE-HOST. Free tier available, no credit card required.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/signup"
                className="flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl transition-all hover:shadow-2xl hover:shadow-blue-600/30 hover:-translate-y-1"
              >
                <Rocket className="w-5 h-5" />
                Create Free Account
              </Link>
              <a
                href="https://t.me/shihab23"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-2xl transition-all border border-white/10"
              >
                <MessageCircle className="w-5 h-5" />
                Message Admin
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-10 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
            <Bot className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="text-sm font-bold">NE-HOST</span>
        </div>
        <p className="text-gray-600 text-sm">
          &copy; 2024 NE-HOST | POWERED BY NE-ADMIN/SHIHAB ADVANCED SYSTEMS
        </p>
      </footer>
    </div>
  )
}
