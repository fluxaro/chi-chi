import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { blogPosts } from '../components/Blog';

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = blogPosts.find(p => p.slug === slug);
  const related = blogPosts.filter(p => p.slug !== slug).slice(0, 3);

  if (!post) return (
    <div className="min-h-screen flex items-center justify-center pt-16">
      <div className="text-center">
        <div className="text-6xl mb-4">🍽️</div>
        <h2 className="text-2xl font-black mb-3" style={{ color: '#2F5D56' }}>Post not found</h2>
        <Link to="/blog" className="text-sm font-bold" style={{ color: '#6FAF9F' }}>← Back to Blog</Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Hero */}
      <div className="pt-16 relative h-80 overflow-hidden">
        <img src={post.img.replace('w=600', 'w=1200')} alt={post.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(47,93,86,0.9) 0%, rgba(47,93,86,0.4) 100%)' }} />
        <div className="absolute bottom-0 left-0 right-0 px-6 pb-10 max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-3"
              style={{ background: '#6FAF9F', color: '#fff' }}>{post.category}</span>
            <h1 className="text-3xl md:text-4xl font-black text-white leading-tight">{post.title}</h1>
            <div className="flex items-center gap-3 mt-3 text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
              <span>{post.date}</span><span>·</span><span>{post.readTime}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-3xl mx-auto">
          <Link to="/blog" className="inline-flex items-center gap-1 text-sm font-bold mb-8 transition-colors hover:text-[#2F5D56]"
            style={{ color: '#6FAF9F' }}>← Back to Blog</Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <p className="text-lg leading-relaxed mb-6" style={{ color: '#4a6b66' }}>{post.excerpt}</p>
            <p className="text-base leading-relaxed" style={{ color: '#4a6b66' }}>{post.content}</p>
          </motion.div>

          {/* Share */}
          <div className="mt-12 pt-8 border-t flex items-center gap-4" style={{ borderColor: '#EAF3F1' }}>
            <span className="text-sm font-bold" style={{ color: '#2F5D56' }}>Share:</span>
            {['WhatsApp', 'Twitter', 'Facebook'].map(s => (
              <button key={s} className="px-4 py-2 rounded-xl text-xs font-bold transition-all hover:scale-105"
                style={{ background: '#EAF3F1', color: '#2F5D56' }}>{s}</button>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-16 px-6" style={{ background: '#f8faf9' }}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-black mb-8" style={{ color: '#1E1E1E' }}>More Stories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map(p => (
              <Link key={p.slug} to={`/blog/${p.slug}`}
                className="bg-white rounded-2xl overflow-hidden group transition-all hover:-translate-y-1"
                style={{ boxShadow: '0 4px 16px rgba(47,93,86,0.07)' }}>
                <div className="h-40 overflow-hidden">
                  <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="p-4">
                  <p className="text-xs mb-1" style={{ color: '#6FAF9F' }}>{p.date}</p>
                  <h3 className="font-black text-sm leading-snug group-hover:text-[#6FAF9F] transition-colors" style={{ color: '#1E1E1E' }}>{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
