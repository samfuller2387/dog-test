import { motion } from 'motion/react';
import { Image as ImageIcon, Heart } from 'lucide-react';

const puppies = [
  {
    id: 1,
    name: "Buddy",
    breed: "Golden Retriever",
    img: "https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=800&auto=format&fit=crop",
    tags: ["Friendly", "Active"]
  },
  {
    id: 2,
    name: "Luna",
    breed: "Husky",
    img: "https://images.unsplash.com/photo-1551717743-49959800b1f6?q=80&w=800&auto=format&fit=crop",
    tags: ["Vocal", "Cool"]
  },
  {
    id: 3,
    name: "Max",
    breed: "Beagle",
    img: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=800&auto=format&fit=crop",
    tags: ["Curious", "Loyal"]
  },
  {
    id: 4,
    name: "Bella",
    breed: "Poodle",
    img: "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?q=80&w=800&auto=format&fit=crop",
    tags: ["Smart", "Elegant"]
  },
  {
    id: 5,
    name: "Charlie",
    breed: "Corgi",
    img: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=800&auto=format&fit=crop",
    tags: ["Short", "Sassy"]
  },
  {
    id: 6,
    name: "Daisy",
    breed: "Dachshund",
    img: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=800&auto=format&fit=crop",
    tags: ["Brave", "Playful"]
  }
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-5xl mb-4">Meet Our Furry Friends</h2>
            <p className="text-gray-500 font-medium text-lg max-w-md">
              A curated collection of the most adorable puppies currently looking for a virtual hug.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="px-6 py-3 bg-white border border-gray-100 rounded-full soft-shadow flex items-center gap-2 font-bold text-gray-700">
              <ImageIcon size={20} className="text-brand-primary" />
              84 Photos
            </div>
            <div className="px-6 py-3 bg-white border border-gray-100 rounded-full soft-shadow flex items-center gap-2 font-bold text-gray-700">
              <Heart size={20} className="text-brand-primary" />
              Over 2k Likes
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {puppies.map((puppy, idx) => (
            <motion.div
              key={puppy.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-4xl overflow-hidden soft-shadow border border-gray-50 cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img 
                  src={puppy.img} 
                  alt={puppy.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <button className="w-full bg-white text-black font-bold py-3 rounded-2xl hover:bg-brand-primary hover:text-white transition-colors">
                        View Profile
                    </button>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl">{puppy.name}</h3>
                    <p className="text-gray-500 font-medium">{puppy.breed}</p>
                  </div>
                  <Heart className="text-gray-200 hover:text-brand-primary transition-colors cursor-pointer" fill="currentColor" size={28} />
                </div>
                <div className="flex gap-2">
                  {puppy.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-600 uppercase tracking-widest">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
