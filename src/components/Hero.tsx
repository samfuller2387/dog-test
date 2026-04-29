import { motion } from 'motion/react';
import { Dog, Sparkles, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-brand-secondary/30 rounded-full blur-[100px] -mr-40 -mt-40" />
      <div className="absolute bottom-0 left-0 -z-10 w-[400px] h-[400px] bg-brand-accent/20 rounded-full blur-[100px] -ml-40 -mb-40" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-brand-primary/10 rounded-full text-brand-primary text-sm font-bold mb-6">
            <Sparkles size={16} />
            The Cutest Corner of the Web
          </div>
          <h1 className="text-6xl md:text-7xl lg:text-8xl leading-[1.1] mb-6">
            Every Dog Deserves <br />
            <span className="gradient-text">Pure Joy</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg leading-relaxed font-medium">
            Explore the wonderful world of puppies. From playful barks to sleepy cuddles, find everything you need to know about your future best friend.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button className="bg-brand-primary text-white px-8 py-4 rounded-full text-lg font-bold soft-shadow hover:scale-105 transition-transform flex items-center gap-2">
              Browse Puppies
              <ArrowRight size={20} />
            </button>
            <button className="bg-white border-2 border-gray-100 text-gray-700 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-50 transition-colors">
              Our Mission
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative z-10 rounded-4xl overflow-hidden soft-shadow rotate-3 hover:rotate-0 transition-transform duration-500">
            <img 
              src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?q=80&w=1000&auto=format&fit=crop" 
              alt="Happy Puppy" 
              className="w-full h-[600px] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute inset-0 border-4 border-dashed border-brand-primary/20 rounded-4xl -rotate-3 -z-10" />
          
          {/* Floating Card */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl soft-shadow z-20 flex items-center gap-4 border border-gray-50"
          >
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold text-xl">
              ✓
            </div>
            <div>
              <p className="text-sm text-gray-500 font-semibold">Today's Puppies</p>
              <p className="text-xl font-bold">124 Adopted!</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
