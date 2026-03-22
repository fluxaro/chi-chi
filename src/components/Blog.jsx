import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export const blogPosts = [
  { slug: 'perfect-jollof-rice', title: 'The Secret Behind Perfect Jollof Rice', date: 'Mar 10, 2026', category: 'Recipes', readTime: '4 min read', img: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600&q=80', excerpt: 'Discover the techniques our chefs use to achieve that smoky, party-style jollof every time.', content: 'The secret to perfect jollof rice lies in the base. Start with a rich tomato and pepper blend, cooked down until the oil floats on top. Use parboiled long-grain rice and always cook on low heat with the lid sealed tight to trap the steam. The smoky bottom — called "party jollof" — comes from letting it sit on low heat for the last 5 minutes without stirring.' },
  { slug: 'pepper-soup-heals', title: 'Why Nigerian Pepper Soup Heals Everything', date: 'Mar 5, 2026', category: 'Culture', readTime: '3 min read', img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80', excerpt: 'From cold nights to celebrations, pepper soup is the ultimate comfort food with real health benefits.', content: 'Nigerian pepper soup is more than a meal — it\'s medicine. The combination of uziza leaves, utazi, and the signature pepper soup spice blend creates a broth that clears sinuses, warms the body, and soothes the soul. Traditionally served at naming ceremonies and as a remedy for colds, it remains one of Nigeria\'s most beloved dishes.' },
  { slug: 'suya-street-food-icon', title: "Suya: Nigeria's Street Food Icon", date: 'Feb 28, 2026', category: 'Culture', readTime: '5 min read', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80', excerpt: "The history, spice blend, and why suya remains one of Africa's most beloved street foods.", content: 'Suya originated with the Hausa people of northern Nigeria and has since conquered the entire continent. The magic is in the yaji — a dry spice mix of ground peanuts, ginger, paprika, and secret spices. Thin-sliced beef is marinated, skewered, and grilled over open coals. Served with raw onions and tomatoes, it\'s a street food experience unlike any other.' },
  { slug: 'egusi-soup-guide', title: 'A Complete Guide to Egusi Soup', date: 'Feb 20, 2026', category: 'Recipes', readTime: '6 min read', img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80', excerpt: 'Everything you need to know about Nigeria\'s most popular soup — from grinding to serving.', content: 'Egusi soup is the crown jewel of Nigerian cuisine. Made from ground melon seeds, it can be prepared in two ways: the frying method (egusi fried in oil first) or the mixing method (egusi mixed with water into a paste). Both yield different textures. Add assorted meat, stockfish, and leafy greens for a complete, hearty meal.' },
  { slug: 'ofada-rice-story', title: 'The Story of Ofada Rice', date: 'Feb 15, 2026', category: 'Culture', readTime: '4 min read', img: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=600&q=80', excerpt: 'How a local unpolished rice variety became a premium dining experience across Nigeria.', content: 'Ofada rice is named after the town of Ofada in Ogun State, Nigeria. Unlike imported polished rice, ofada is locally grown, unpolished, and has a distinctive earthy aroma. It\'s traditionally served with a spicy ayamase (designer stew) made with green peppers and assorted offal. What was once peasant food is now a premium restaurant staple.' },
  { slug: 'nigerian-breakfast-guide', title: 'The Ultimate Nigerian Breakfast Guide', date: 'Feb 8, 2026', category: 'Recipes', readTime: '5 min read', img: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80', excerpt: 'From akara and pap to plantain and eggs — the best ways to start your morning Nigerian style.', content: 'Nigerian breakfast is a celebration. Akara (bean cakes) with ogi (pap) is the classic combo. Fried plantain with scrambled eggs is the quick weekday option. Yam and egg sauce is the weekend treat. Each region has its own morning staple, but they all share one thing: bold flavors that wake you up better than any coffee.' },
];

export default function Blog({ preview = false }) {
  const displayed = preview ? blogPosts.slice(0, 3) : blogPosts;

  return (
    <section className="py-24 px-6" style={{ background: '#f8faf9' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold mb-3 uppercase tracking-wider"
              style={{ background: '#EAF3F1', color: '#6FAF9F' }}>Blog & Stories</span>
            <h2 className="text-4xl md:text-5xl font-black" style={{ color: '#1E1E1E' }}>
              Food <span style={{ color: '#6FAF9F' }}>Stories</span> & Tips
            </h2>
          </div>
          {preview && (
            <Link to="/blog"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm border-2 transition-all hover:bg-[#EAF3F1] self-start md:self-auto"
              style={{ borderColor: '#6FAF9F', color: '#2F5D56' }}>
              All Articles →
            </Link>
          )}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayed.map((post, i) => (
            <motion.article key={post.slug}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl overflow-hidden group cursor-pointer"
              style={{ boxShadow: '0 4px 24px rgba(47,93,86,0.07)' }}>
              <div className="h-52 overflow-hidden relative">
                <motion.img whileHover={{ scale: 1.07 }} transition={{ duration: 0.4 }}
                  src={post.img} alt={post.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full text-xs font-bold text-white"
                    style={{ background: 'rgba(47,93,86,0.85)', backdropFilter: 'blur(8px)' }}>
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3 text-xs" style={{ color: '#7a9e99' }}>
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="font-black text-base mb-2 leading-snug group-hover:text-[#6FAF9F] transition-colors" style={{ color: '#1E1E1E' }}>
                  {post.title}
                </h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: '#7a9e99' }}>{post.excerpt}</p>
                <Link to={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-bold transition-all hover:gap-2"
                  style={{ color: '#6FAF9F' }}>
                  Read More <span>→</span>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
