import { Dog, Heart, Sparkles, Wand2 } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export default function Header() {
  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <nav className="max-w-7xl mx-auto flex items-center justify-between bg-white/70 backdrop-blur-xl border border-white/20 px-6 py-3 rounded-4xl soft-shadow">
        <div className="flex items-center gap-2">
          <div className="bg-brand-primary p-2 rounded-2xl">
            <Dog className="text-white" size={24} />
          </div>
          <span className="text-xl font-bold font-display tracking-tight text-gray-800">Paws & Play</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#gallery" className="hover:text-brand-primary transition-colors">Puppy Gallery</a>
          <a href="#facts" className="hover:text-brand-primary transition-colors">Puppy Facts</a>
          <a href="#generator" className="hover:text-brand-primary transition-colors">Name Generator</a>
        </div>

        <button className="bg-brand-primary hover:bg-orange-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105 active:scale-95 flex items-center gap-2">
          <Heart size={18} fill="currentColor" />
          Adopt Love
        </button>
      </nav>
    </motion.header>
  );
}
