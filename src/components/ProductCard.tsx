import { MessageCircle } from 'lucide-react';
import type { Product } from '../lib/supabase';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '923075516313';

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(
      `Hi, I'm interested in this product: ${product.name}`
    );
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <div className="group bg-zinc-900 rounded-xl overflow-hidden border border-white/5 hover:border-amber-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-amber-500/10">
      <div className="relative overflow-hidden aspect-square">
        <img
          src={product.image_url || 'https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=800'}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="p-6">
        <div className="mb-2">
          <span className="inline-block px-3 py-1 bg-amber-500/10 text-amber-500 text-xs font-semibold rounded-full">
            {product.category}
          </span>
        </div>

        <h3 className="text-white font-bold text-xl mb-2 group-hover:text-amber-500 transition-colors">
          {product.name}
        </h3>

        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        {product.price && (
          <p className="text-2xl font-bold text-amber-500 mb-4">
            ${product.price.toLocaleString()}
          </p>
        )}

        <button
          onClick={handleWhatsAppClick}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center space-x-2 transition-all duration-300 hover:shadow-lg hover:shadow-green-600/30"
        >
          <MessageCircle className="h-5 w-5" />
          <span>Contact on WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
