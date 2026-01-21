
import React from 'react';
import { ChevronLeft, Heart, Sparkles, Droplets, ShieldCheck, Share2 } from 'lucide-react';
import { Product } from '../types';

interface ProductDetailsViewProps {
  product: Product;
  onBack: () => void;
}

const ProductDetailsView: React.FC<ProductDetailsViewProps> = ({ product, onBack }) => {
  const [isWishlisted, setIsWishlisted] = React.useState(false);

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
    if (!isWishlisted) {
      // In a real app, this would trigger a state change or API call
    }
  };

  return (
    <div className="bg-white min-h-full animate-in slide-in-from-right duration-500">
      {/* Header Image */}
      <div className="relative aspect-square bg-stone-100 overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        
        {/* Top Controls */}
        <div className="absolute top-6 left-6 right-6 flex justify-between">
          <button 
            onClick={onBack}
            className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-stone-900 shadow-sm active:scale-90 transition-transform"
          >
            <ChevronLeft size={20} />
          </button>
          <button className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-stone-900 shadow-sm active:scale-90 transition-transform">
            <Share2 size={18} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-8 relative z-10 bg-white rounded-t-[2.5rem] pt-8 pb-12 space-y-8">
        {/* Title & Price */}
        <div className="space-y-2">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] uppercase tracking-widest font-bold text-stone-400">Prata 625 Limited</span>
              <h2 className="text-3xl font-display font-bold text-stone-900 leading-tight">{product.name}</h2>
            </div>
            <button 
              onClick={handleWishlist}
              className={`p-3 rounded-2xl transition-all ${isWishlisted ? 'bg-red-50 text-red-500' : 'bg-stone-50 text-stone-300'}`}
            >
              <Heart size={24} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
          </div>
          <p className="text-2xl font-medium text-stone-900">{product.price}</p>
        </div>

        {/* Description */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-widest text-stone-900">Sobre a peça</h3>
          <p className="text-sm text-stone-500 leading-relaxed">
            {product.description || "Uma peça atemporal desenhada para capturar a luz e celebrar momentos especiais. Forjada em Prata 625 de alta qualidade, esta joia oferece um brilho sofisticado e durabilidade excepcional."}
          </p>
        </div>

        {/* Wishlist Button - Primary Action */}
        <button 
          onClick={handleWishlist}
          className={`w-full py-4 rounded-2xl font-bold transition-all shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] ${
            isWishlisted 
            ? 'bg-stone-100 text-stone-900' 
            : 'bg-stone-900 text-white shadow-stone-200'
          }`}
        >
          <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
          {isWishlisted ? 'Remover da Lista de Desejos' : 'Adicionar à Lista de Desejos'}
        </button>

        {/* Care Tips Section - Apple Style Cards */}
        <div className="space-y-4 pt-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-stone-900">Guia de Conservação</h3>
          <div className="grid grid-cols-1 gap-3">
            <CareCard 
              icon={<Sparkles className="text-amber-500" />} 
              title="Brilho Duradouro" 
              desc="Limpe delicadamente com uma flanela seca após o uso para remover resíduos de pele." 
            />
            <CareCard 
              icon={<Droplets className="text-blue-500" />} 
              title="Evite Umidade" 
              desc="Retire sua prata 625 ao entrar no mar, piscina ou durante o banho." 
            />
            <CareCard 
              icon={<ShieldCheck className="text-green-500" />} 
              title="Armazenamento Elite" 
              desc="Guarde em locais fechados e individuais para evitar oxidação e riscos." 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const CareCard = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="bg-stone-50 p-4 rounded-3xl flex gap-4 items-start border border-stone-100/50">
    <div className="p-2.5 bg-white rounded-2xl shadow-sm">
      {icon}
    </div>
    <div className="space-y-0.5">
      <h4 className="text-sm font-bold text-stone-900">{title}</h4>
      <p className="text-xs text-stone-500 leading-relaxed">{desc}</p>
    </div>
  </div>
);

export default ProductDetailsView;
