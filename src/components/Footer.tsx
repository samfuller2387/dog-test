import { Dog, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-brand-primary p-2 rounded-2xl">
                <Dog className="text-white" size={24} />
              </div>
              <span className="text-2xl font-bold font-display tracking-tight">Paws & Play</span>
            </div>
            <p className="text-gray-500 font-medium leading-relaxed">
              Making the world a fluffier place, one paw at a time. Join our community of puppy enthusiasts today.
            </p>
          </div>

          <div>
            <h4 className="text-gray-900 font-bold mb-6">Explore</h4>
            <ul className="space-y-4 text-gray-500 font-medium">
              <li><a href="#" className="hover:text-brand-primary transition-colors">Adopt a Puppy</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Puppy Care Guide</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Breed Explorer</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Store</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-bold mb-6">Support</h4>
            <ul className="space-y-4 text-gray-500 font-medium">
              <li><a href="#" className="hover:text-brand-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-brand-primary transition-colors">Help Center</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-bold mb-6">Join the Pack</h4>
            <p className="text-gray-500 font-medium mb-6">Get weekly updates on new arrivals and puppy tips.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-gray-50 border-none rounded-2xl px-4 py-3 text-sm focus:ring-2 focus:ring-brand-primary/20 outline-none w-full"
              />
              <button className="bg-brand-primary text-white p-3 rounded-2xl hover:scale-105 transition-transform">
                <Dog size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-400 text-sm font-medium">
            © 2026 Paws & Play. Built with love for puppies everywhere.
          </p>
          <div className="flex gap-6">
            <Instagram size={20} className="text-gray-400 hover:text-brand-primary cursor-pointer transition-colors" />
            <Twitter size={20} className="text-gray-400 hover:text-brand-primary cursor-pointer transition-colors" />
            <Facebook size={20} className="text-gray-400 hover:text-brand-primary cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
}
