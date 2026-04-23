import React from 'react';
import { ExternalLink, ChevronRight } from 'lucide-react';

const ProductListItem = ({ product }) => {
  if (!product) return null;

  const handleOpen = () => {
    if (product.url) {
      window.open(product.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div 
      className="group bg-white rounded-xl border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-5 hover:border-blue-300 hover:bg-slate-50/50 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300"
    >
      {/* Left side: Product image */}
      <div className="w-full sm:w-32 h-24 sm:h-20 flex-shrink-0 rounded-lg overflow-hidden bg-slate-100 border border-slate-100 group-hover:border-blue-100 transition-colors">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-blue-50">
            <span className="text-blue-300 text-[10px] font-bold uppercase tracking-wider">Portal</span>
          </div>
        )}
      </div>

      {/* Middle: Name + Description */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="text-lg font-bold text-slate-900 truncate">
            {product.name}
          </h3>
          <span className="flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
        </div>
        <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 max-w-2xl">
          {product.description}
        </p>
      </div>

      {/* Right side: CTA button */}
      <div className="w-full sm:w-auto flex-shrink-0">
        <button
          onClick={handleOpen}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-50 text-blue-600 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300 group/btn"
        >
          <span>Open Portal</span>
          <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default ProductListItem;
