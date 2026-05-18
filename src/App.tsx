import { Mail, Phone, MapPin, GraduationCap, Briefcase, Award, Users, BookOpen, Globe, ExternalLink, Github, Linkedin, Instagram } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <div className="min-h-screen py-12 px-4 md:px-8 max-w-6xl mx-auto selection:bg-emerald-400 selection:text-emerald-950">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="bento-grid"
      >
        {/* Header - Profile */}
        <motion.header 
          variants={itemVariants}
          className="col-span-12 md:col-span-8 cv-card flex flex-col justify-center min-h-[300px] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px] -mr-32 -mt-32"></div>
          <p className="text-emerald-400 text-xs font-mono uppercase tracking-[0.3em] mb-4 font-bold">Resumé 2026</p>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.9] text-zinc-100 mb-6">
            RICO <br /> MUHAMMAD <br /> ADIMA
          </h1>
          <div className="flex flex-wrap gap-6 mt-4">
            <div className="flex items-center gap-2 text-zinc-500 text-sm font-medium uppercase tracking-widest">
              <MapPin className="w-4 h-4 text-emerald-500" />
              Temanggung, ID
            </div>
            <div className="flex items-center gap-2 text-zinc-500 text-sm font-medium uppercase tracking-widest">
              <Briefcase className="w-4 h-4 text-emerald-500" />
              Creative Professional
            </div>
          </div>
        </motion.header>

        {/* Contact Cell */}
        <motion.div 
          variants={itemVariants}
          className="col-span-12 md:col-span-4 bg-emerald-500 rounded-[2rem] p-8 text-emerald-950 flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <h3 className="text-xs uppercase tracking-widest font-black opacity-60">Connect</h3>
            <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center text-emerald-100">
              <Mail className="w-5 h-5" />
            </div>
          </div>
          <div className="space-y-4">
            <a href="mailto:rikoadima15@gmail.com" className="block group">
              <p className="text-xs font-bold uppercase tracking-widest opacity-40 mb-1">Email</p>
              <p className="text-lg font-bold truncate group-hover:underline">rikoadima15@gmail.com</p>
            </a>
            <a href="tel:+6285848601183" className="block group">
              <p className="text-xs font-bold uppercase tracking-widest opacity-40 mb-1">Mobile</p>
              <p className="text-lg font-bold group-hover:underline">+62 858-4860-1183</p>
            </a>
          </div>
          <div className="pt-6 border-t border-emerald-600/30 flex gap-4">
             <div className="w-10 h-10 rounded-xl bg-emerald-600/80 hover:bg-emerald-700 transition-colors flex items-center justify-center cursor-pointer">
                <Linkedin className="w-5 h-5" />
             </div>
             <div className="w-10 h-10 rounded-xl bg-emerald-600/80 hover:bg-emerald-700 transition-colors flex items-center justify-center cursor-pointer">
                <Instagram className="w-5 h-5" />
             </div>
          </div>
        </motion.div>

        {/* Summary */}
        <motion.section 
          variants={itemVariants}
          className="col-span-12 md:col-span-8 cv-card flex flex-col justify-center"
        >
          <h2 className="section-title">Summary</h2>
          <p className="text-xl md:text-2xl leading-tight font-light text-zinc-300">
            Dedikasi tinggi, kreatif, dan memiliki kemampuan adaptasi yang cepat. Saya berfokus pada hasil dengan minat besar dalam <span className="text-emerald-400 font-normal">pengembangan diri</span> dan kontribusi profesional, mengasah kemampuan strategis serta teknis melalui pengalaman magang dan organisasi.
          </p>
        </motion.section>

        {/* Education Box */}
        <motion.section 
          variants={itemVariants}
          className="col-span-12 md:col-span-4 cv-card overflow-hidden relative group"
        >
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full blur-2xl -mr-12 -mt-12 transition-transform group-hover:scale-150 duration-500"></div>
          <h2 className="section-title">Education</h2>
          <div className="space-y-4">
            <div>
              <p className="text-emerald-500 font-mono text-xs font-bold mb-1">2020 — 2024</p>
              <h4 className="font-bold text-zinc-100">Universitas Tidar</h4>
              <p className="text-zinc-500 text-xs italic">Sarjana Ekonomi & Bisnis • IPK 3.75</p>
            </div>
            <div className="h-px bg-zinc-800"></div>
            <div>
              <p className="text-zinc-500 font-mono text-xs font-bold mb-1">2017 — 2020</p>
              <h4 className="font-bold text-zinc-100">SMA N 1 Temanggung</h4>
              <p className="text-zinc-500 text-xs italic">IPA</p>
            </div>
          </div>
        </motion.section>

        {/* Experience Cell */}
        <motion.section 
          variants={itemVariants}
          className="col-span-12 md:col-span-7 md:row-span-2 cv-card"
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="section-title mb-0">Experience</h2>
            <div className="px-3 py-1 bg-zinc-800 rounded-full text-[10px] font-bold uppercase tracking-widest text-zinc-400 border border-zinc-700">
              Work History
            </div>
          </div>
          
          <div className="space-y-8">
            <div className="relative pl-6 border-l border-emerald-500/30">
              <div className="absolute -left-[4.5px] top-0 w-2 h-2 rounded-full bg-emerald-500"></div>
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-zinc-100">PT. INDO DIGITAL KREATIF</h4>
                <span className="text-[10px] font-mono text-zinc-500 mt-1">2023</span>
              </div>
              <p className="text-emerald-400 text-xs font-bold mb-3">Digital Marketing Assistant</p>
              <ul className="text-sm text-zinc-400 space-y-2 list-none">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-1">→</span>
                  Mengelola kampanye media sosial & meningkatkan engagement 25%.
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-1">→</span>
                  Menganalisis tren pasar bulanan untuk strategi konten.
                </li>
              </ul>
            </div>

            <div className="relative pl-6 border-l border-zinc-800">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-bold text-zinc-100">Himpunan Mahasiswa Ekonomi</h4>
                <span className="text-[10px] font-mono text-zinc-500 mt-1">2021 — 22</span>
              </div>
              <p className="text-zinc-500 text-xs font-bold mb-3">Ketua Divisi Humas</p>
              <p className="text-sm text-zinc-400">
                Mengkoordinasikan kerjasama 10+ mitra eksternal & Seminar Nasional (500+ peserta).
              </p>
            </div>
          </div>
        </motion.section>

        {/* Skills Tag Cloud */}
        <motion.section 
          variants={itemVariants}
          className="col-span-12 md:col-span-5 cv-card bg-zinc-100 text-zinc-900 border-none"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-zinc-400 text-xs uppercase tracking-widest font-black">Top Skills</h2>
            <Award className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="flex flex-wrap gap-2">
            {["Strategy", "Digital Marketing", "Analysis", "Canva", "Copywriting", "Leadership", "Public Speaking", "Problem Solving"].map((skill) => (
              <span key={skill} className="px-3 py-2 bg-zinc-900 text-white rounded-xl text-xs font-bold uppercase tracking-wider">
                {skill}
              </span>
            ))}
          </div>
        </motion.section>

        {/* Languages & Extras */}
        <motion.section 
          variants={itemVariants}
          className="col-span-12 md:col-span-5 cv-card flex flex-col justify-center"
        >
          <h2 className="section-title">Languages</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-zinc-800/30 rounded-2xl border border-zinc-800/50">
              <p className="text-xs font-bold text-zinc-500 uppercase mb-2">ID</p>
              <p className="text-lg font-bold">Native</p>
            </div>
            <div className="p-4 bg-zinc-800/30 rounded-2xl border border-zinc-800/50">
              <p className="text-xs font-bold text-zinc-500 uppercase mb-2">EN</p>
              <p className="text-lg font-bold">Fluent</p>
            </div>
          </div>
        </motion.section>

        {/* Bottom CTA / Print */}
        <motion.div 
          variants={itemVariants}
          className="col-span-12 cv-card bg-zinc-900 border-emerald-500/20 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
             <h3 className="text-xl font-bold mb-1">Professional Portfolio</h3>
             <p className="text-zinc-500 text-sm italic">Cek info lengkap melalui kotak kontak di atas.</p>
          </div>
          <button 
            onClick={() => window.print()}
            className="px-8 py-4 bg-emerald-500 text-emerald-950 font-black rounded-2xl hover:scale-105 transition-all uppercase tracking-widest text-xs flex items-center gap-3"
          >
            Digital Resume PDF <ExternalLink className="w-4 h-4" />
          </button>
        </motion.div>
      </motion.div>
      
      <footer className="mt-12 flex flex-col md:flex-row justify-between text-[10px] text-zinc-600 uppercase tracking-[0.3em] font-bold gap-4 text-center">
        <span>Digital CV © 2026</span>
        <span>Rico Muhammad Adima — Temanggung</span>
        <span>Built with Tailwind + Motion</span>
      </footer>
    </div>
  );
}
