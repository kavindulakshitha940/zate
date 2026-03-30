import Link from 'next/link'
import { 
  Shirt, 
  Gift, 
  Leaf, 
  Carrot,
  ChevronRight,
  ArrowRight,
  Tag
} from 'lucide-react'
import { createClient } from '@/utils/supabase/server'

const CATEGORY_STYLE_MAP: Record<string, any> = {
  'Electronics': {
    icon: Shirt, // Using shirt as fallback for now
    color: 'from-blue-500/10 to-indigo-500/10 text-blue-600 border-blue-100',
    description: 'Latest gadgets and high-performance electronic devices.'
  },
  'Fashion': {
    icon: Shirt,
    color: 'from-purple-500/10 to-blue-500/10 text-purple-600 border-purple-100',
    description: "Upgrade your style with our premium selection of clothing and footwear."
  },
  'Gifts': {
    icon: Gift,
    color: 'from-pink-500/10 to-rose-500/10 text-pink-600 border-pink-100',
    description: 'Unique handcrafted treasures and perfect gift sets for every occasion.'
  },
  'Plants': {
    icon: Leaf,
    color: 'from-emerald-500/10 to-teal-500/10 text-emerald-600 border-emerald-100',
    description: 'Breathe life into your space with our beautiful indoor and outdoor greenery.'
  },
  'Fresh Produce': {
    icon: Carrot,
    color: 'from-orange-500/10 to-yellow-500/10 text-orange-600 border-orange-100',
    description: 'Farm-fresh fruits and vegetables delivered straight to your doorstep.'
  }
}

const DEFAULT_STYLE = {
  icon: Tag,
  color: 'from-gray-500/10 to-slate-500/10 text-gray-600 border-gray-100',
  description: 'Explore our growing collection of curated products in this category.'
}

export default async function CategoriesPage() {
  const supabase = await createClient()
  const { data: dbCategories } = await supabase.from('categories').select('*').order('name')

  const categories = (dbCategories || []).map(cat => ({
    ...cat,
    title: cat.name,
    ...(CATEGORY_STYLE_MAP[cat.name] || DEFAULT_STYLE)
  }))

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Header section */}
      <div className="bg-white border-b border-gray-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-50 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 opacity-50"></div>
        <div className="container mx-auto px-4 py-20 text-center relative z-10">
          <h1 className="text-6xl font-black tracking-tight font-poppins mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 via-purple-900 to-gray-600">
            Shop by Category
          </h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto font-inter leading-relaxed">
            Discover a world of hand-picked treasures, artisanal crafts, and fresh essentials.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {categories.map((cat, i) => (
            <div 
              key={cat.id || i}
              className={`group flex flex-col p-10 rounded-[3rem] border-2 bg-gradient-to-br ${cat.color} transition-all duration-700 hover:shadow-2xl hover:-translate-y-2 relative overflow-hidden`}
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/20 blur-[60px] rounded-full translate-x-1/2 -translate-y-1/2 transition-all group-hover:scale-150 duration-700"></div>
              
              <div className="flex items-start justify-between mb-10 relative z-10">
                <div className="w-20 h-20 rounded-[1.5rem] bg-white flex items-center justify-center shadow-xl shadow-gray-200/50 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                  <cat.icon size={40} strokeWidth={2.5} />
                </div>
                <Link 
                  href={`/products?category=${encodeURIComponent(cat.title)}`}
                  className="p-4 rounded-full bg-white/80 hover:bg-white text-gray-400 hover:text-gray-900 transition-all shadow-md active:scale-90"
                >
                  <ArrowRight size={24} />
                </Link>
              </div>

              <div className="relative z-10">
                <h2 className="text-4xl font-black font-poppins text-gray-900 mb-4 tracking-tight">{cat.title}</h2>
                <p className="text-gray-600 font-inter leading-relaxed mb-10 font-medium text-lg">{cat.description}</p>
                
                <Link 
                  href={`/products?category=${encodeURIComponent(cat.title)}`}
                  className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-inherit hover:translate-x-2 transition-transform"
                >
                  View Collection <ChevronRight size={16} strokeWidth={3} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-32 text-center p-20 rounded-[5rem] bg-gradient-to-r from-gray-900 to-black text-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden relative border border-white/5">
          <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-purple-600/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-blue-600/10 blur-[150px] rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <h2 className="text-5xl font-black font-poppins mb-8 relative z-10 tracking-tight">Can't find your style?</h2>
          <p className="text-gray-400 mb-12 text-xl max-w-2xl mx-auto relative z-10 leading-relaxed font-inter font-medium">
            Our catalog is constantly growing with new artisanal brands. Check back often for new arrivals.
          </p>
          <Link 
            href="/products"
            className="inline-flex items-center gap-4 px-12 py-6 bg-white text-gray-900 rounded-[2rem] font-black text-xl hover:scale-105 transition-all shadow-[0_20px_50px_rgba(255,255,255,0.2)] group active:scale-95"
          >
            Show All Products <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  )
}
