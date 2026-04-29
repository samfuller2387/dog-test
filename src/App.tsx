/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import PuppyGenerator from './components/PuppyGenerator';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFFBF9]">
      <Header />
      <main>
        <Hero />
        <Gallery />
        <PuppyGenerator />
        
        {/* Puppy Facts Feature */}
        <section id="facts" className="py-24 px-6">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
                <div className="flex-1 space-y-8">
                    <h2 className="text-5xl md:text-6xl">
                        Wait, did you <br />
                        <span className="text-brand-accent">know this?</span>
                    </h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        {[
                            { title: "Dreaming Paws", text: "Puppies dream just like humans. You might see them twitching their paws or making quiet barking noises while asleep." },
                            { title: "Incredible Smell", text: "A puppy's sense of smell is nearly 100,000 times more powerful than a human's!" },
                            { title: "Ear Muscles", text: "Dogs have about 18 muscles in each ear, allowing them to tilt and rotate them to pinpoint sounds." },
                            { title: "Tail Talk", text: "A wagging tail doesn't always mean happy! It can also mean excitement, tension, or even a question." }
                        ].map((fact, i) => (
                            <div key={i} className="p-6 bg-white rounded-3xl soft-shadow border border-gray-50 hover:scale-[1.02] transition-transform">
                                <h4 className="text-xl mb-2 text-brand-primary">{fact.title}</h4>
                                <p className="text-gray-600 font-medium text-sm leading-relaxed">{fact.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex-1 relative">
                    <div className="rounded-[4rem] overflow-hidden soft-shadow relative z-10">
                        <img 
                            src="https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1000&auto=format&fit=crop" 
                            alt="Funny Puppy" 
                            className="w-full aspect-square object-cover"
                            referrerPolicy="no-referrer"
                        />
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-brand-primary/5 rounded-full -z-10 blur-3xl" />
                </div>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
