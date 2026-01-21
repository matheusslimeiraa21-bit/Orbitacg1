
import React from 'react';
import { ShoppingBag, Star, Sparkles, Heart, ChevronRight, LayoutGrid, Globe } from 'lucide-react';
import { Product } from '../types';

interface HomeViewProps {
  onSelectProduct: (product: Product) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onSelectProduct }) => {
  const featuredProducts: Product[] = [
    { 
      id: '1', 
      name: 'Anel Solitário', 
      price: 'R$ 189', 
      image: 'https://picsum.photos/seed/ring1/800',
      category: 'Anéis',
      description: 'Anel clássico em Prata 625 com cristal lapidado. Perfeito para ocasiões que pedem elegância discreta.'
    },
    { 
      id: '2', 
      name: 'Corrente Veneziana', 
      price: 'R$ 245', 
      image: 'https://picsum.photos/seed/necklace1/800',
      category: 'Colares',
      description: 'Corrente de trama veneziana fina, oferecendo um movimento suave e brilho intenso em Prata 625.'
    },
    { 
      id: '3', 
      name: 'Brinco Argola', 
      price: 'R$ 120', 
      image: 'https://picsum.photos/seed/earring1/800',
      category: 'Brincos',
      description: 'Argolas polidas de tamanho médio. O acessório essencial para o dia a dia da mulher moderna.'
    }
  ];

  return (
    <div className="p-4 space-y-6">
      {/* Welcome & Card Section */}
      <section className="bg-gradient-to-br from-stone-800 to-stone-950 rounded-[2.5rem] p-7 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        <div className="flex justify-between items-start mb-6 relative z-10">
          <div>
            <h2 className="text-[10px] opacity-60 uppercase tracking-[0.2em] font-bold">Programa de Fidelidade</h2>
            <p className="text-2xl font-display font-bold mt-1">ÓRBITA ELITE</p>
          </div>
          <div className="bg-white/10 p-2.5 rounded-2xl backdrop-blur-md border border-white/10">
            <Star size={24} className="text-amber-400" />
          </div>
        </div>
        <div className="flex items-end justify-between relative z-10">
          <div className="space-y-1">
            <p className="text-[10px] opacity-50 uppercase font-bold tracking-wider">Pontos Prata</p>
            <p className="text-3xl font-black">4.850</p>
          </div>
          <button className="bg-white text-stone-900 px-5 py-2.5 rounded-2xl text-xs font-bold shadow-lg hover:scale-105 active:scale-95 transition-all">
            Resgatar Joia
          </button>
        </div>
      </section>

      {/* Quick Categories */}
      <section className="grid grid-cols-4 gap-4 px-2">
        <QuickActionButton icon={<ShoppingBag className="text-stone-700" size={20} />} label="Anéis" />
        <QuickActionButton icon={<LayoutGrid className="text-stone-700" size={20} />} label="Colares" />
        <QuickActionButton icon={<Sparkles className="text-stone-700" size={20} />} label="Brincos" />
        <QuickActionButton icon={<Heart className="text-stone-700" size={20} />} label="Desejos" />
      </section>

      {/* Featured Collection */}
      <section className="bg-white rounded-[2rem] p-6 shadow-sm border border-stone-100">
        <div className="flex justify-between items-center mb-5">
          <h3 className="font-bold text-stone-800 flex items-center gap-2 font-display text-xl">
            Coleção Prata 625
          </h3>
          <button className="text-xs text-stone-400 font-bold uppercase tracking-wider flex items-center gap-1">
            Ver tudo <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide -mx-2 px-2">
          {featuredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product}
              onClick={() => onSelectProduct(product)} 
            />
          ))}
        </div>
      </section>

      {/* Promotions Banner */}
      <section className="relative h-52 rounded-[2.5rem] overflow-hidden shadow-lg group">
        <img 
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop" 
          alt="Joias de Prata" 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/90 via-stone-900/20 to-transparent flex flex-col justify-end p-7">
          <p className="text-white font-display font-bold text-2xl leading-tight">Brilho Eterno 625</p>
          <p className="text-stone-300 text-xs mt-1 font-medium">Lançamentos exclusivos com acabamento manual.</p>
          <button className="mt-4 text-[10px] bg-white text-stone-900 font-black uppercase tracking-widest py-3 px-8 rounded-2xl w-fit shadow-xl hover:bg-stone-100 active:scale-95 transition-all">
            Explorar
          </button>
        </div>
      </section>

      {/* Footer Link */}
      <div className="flex flex-col items-center justify-center py-8 opacity-40 hover:opacity-100 transition-opacity">
        <a 
          href="https://orbitabr1.com.br" 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.3em] text-stone-900"
        >
          <Globe size={14} />
          orbitabr1.com.br
        </a>
      </div>
    </div>
  );
};

const QuickActionButton = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
  <button className="flex flex-col items-center gap-2.5 group">
    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-stone-100 group-hover:bg-stone-50 group-active:scale-90 transition-all">
      {icon}
    </div>
    <span className="text-[9px] font-black text-stone-400 uppercase tracking-widest">{label}</span>
  </button>
);

const ProductCard: React.FC<{ product: Product, onClick: () => void }> = ({ product, onClick }) => (
  <button 
    onClick={onClick}
    className="min-w-[160px] space-y-3 text-left group active:scale-[0.98] transition-transform"
  >
    <div className="aspect-[4/5] rounded-[2rem] overflow-hidden bg-stone-100 shadow-sm relative">
      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      <div className="absolute top-3 right-3 p-2 bg-white/20 backdrop-blur-md rounded-full text-white">
        <Sparkles size={14} />
      </div>
    </div>
    <div className="px-1">
      <h4 className="text-sm font-bold text-stone-900 truncate tracking-tight">{product.name}</h4>
      <p className="text-sm text-stone-400 font-medium">{product.price}</p>
    </div>
  </button>
);

export default HomeView;
