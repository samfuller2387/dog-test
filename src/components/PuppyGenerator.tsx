import { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { Wand2, Loader2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export default function PuppyGenerator() {
  const [breed, setBreed] = useState('');
  const [personality, setPersonality] = useState('playful');
  const [names, setNames] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generateNames = async () => {
    if (!breed) {
      setError('Please enter a breed!');
      return;
    }
    setLoading(true);
    setError('');
    
    try {
      const response = await genAI.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate 5 unique and adorable puppy names for a ${personality} ${breed}. Return ONLY the names as a comma-separated list, nothing else.`,
      });
      
      const text = response.text || '';
      const nameList = text.split(',').map(s => s.trim()).filter(Boolean);
      setNames(nameList);
    } catch (err) {
      console.error(err);
      setError('Could not generate names. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="generator" className="py-24 px-6 bg-gray-50">
      <div className="max-w-4xl mx-auto bg-white rounded-4xl soft-shadow p-8 md:p-12 border border-gray-100 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 opacity-5">
            <Sparkles size={120} className="text-brand-primary" />
        </div>

        <div className="text-center mb-10">
          <h2 className="text-4xl mb-4">AI Puppy Name Generator</h2>
          <p className="text-gray-500 font-medium max-w-lg mx-auto text-lg leading-relaxed">
            Can't decide on a name? Let our AI assistant find the perfect match for your new furry friend.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8 relative z-10">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-600 uppercase tracking-wider ml-1">Breed Name</label>
            <input 
              type="text" 
              placeholder="e.g. Golden Retriever" 
              className="w-full bg-gray-50 border-2 border-transparent focus:border-brand-primary/30 focus:bg-white transition-all rounded-2xl px-6 py-4 text-lg outline-none"
              value={breed}
              onChange={(e) => setBreed(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-600 uppercase tracking-wider ml-1">Personality</label>
            <select 
              className="w-full bg-gray-50 border-2 border-transparent focus:border-brand-primary/30 focus:bg-white transition-all rounded-2xl px-6 py-4 text-lg outline-none appearance-none cursor-pointer"
              value={personality}
              onChange={(e) => setPersonality(e.target.value)}
            >
              <option value="playful">Playful & Energetic</option>
              <option value="calm">Calm & Gentle</option>
              <option value="grumpy">Funny & Grumpy</option>
              <option value="brave">Brave & Bold</option>
              <option value="sweet">Sweet & Cuddly</option>
            </select>
          </div>
        </div>

        <button 
          onClick={generateNames}
          disabled={loading}
          className="w-full bg-brand-primary text-white py-5 rounded-2xl text-xl font-bold soft-shadow hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <Loader2 className="animate-spin" size={28} />
          ) : (
            <Wand2 size={28} />
          )}
          Generate Perfect Names
        </button>

        {error && (
            <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-red-500 font-bold text-center"
            >
                {error}
            </motion.p>
        )}

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <AnimatePresence mode="popLayout">
            {names.map((name, idx) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ scale: 1.1, rotate: [-1, 1, -1] }}
                className="px-8 py-4 bg-brand-primary/5 border border-brand-primary/10 rounded-2xl text-2xl font-bold text-brand-primary hover:bg-brand-primary/10 cursor-pointer transition-colors"
              >
                {name}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
