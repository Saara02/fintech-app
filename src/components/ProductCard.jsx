import React from 'react';
import { ExternalLink, CheckCircle } from 'lucide-react';

const ProductCard = ({ product }) => {
  if (!product) return null;

  const handleOpen = () => {
    if (product.url) {
      window.open(product.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-2 flex flex-col">
      {/* Image with gradient overlay */}
      <div className="relative h-52 overflow-hidden bg-slate-100">
        {product.image ? (
          <>
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              onError={(e) => {
                e.currentTarget.parentElement.style.background = 'linear-gradient(135deg, #dbeafe, #e0e7ff)';
                e.currentTarget.style.display = 'none';
              }}
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #dbeafe, #e0e7ff)' }}>
            <span className="text-blue-400 text-sm font-medium">Portal Image</span>
          </div>
        )}

        {/* Live badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-full border border-white/50">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
          </span>
          <span className="text-xs font-semibold text-slate-700">Live</span>
        </div>
      </div>

      {/* Card content */}
      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-slate-900 mb-2">{product.name}</h3>
        <p className="text-slate-500 text-sm leading-relaxed flex-1 mb-6">
          {product.description}
        </p>

        <button
          onClick={handleOpen}
          className="w-full flex items-center justify-center gap-2 py-3 text-sm font-semibold rounded-xl transition-all duration-300 group-hover:shadow-lg group-hover:shadow-blue-500/20"
          style={{
            background: 'linear-gradient(135deg, #2563eb, #4f46e5)',
            color: 'white',
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '0.92'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
        >
          Open Portal
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
