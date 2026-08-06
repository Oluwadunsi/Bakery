import type { Product } from '../data/types.ts';
import placeholder from "../assets/placeholder.svg";
import {ChevronRight }  from 'lucide-react';
  

export default function SortimentCard({ product, onSelect }: { product: Product, onSelect: (id: number) => void }) {
  return (
    <article className="flex flex-col gap-0 bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)] transition-shadow duration-300">
      <img
        src={product.image || placeholder}
        alt={product.name}
        loading="lazy"
        className="w-full h-[170px] object-cover shrink-0"
      />
      <div className="flex flex-col justify-between p-4 flex-1">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-['Lora'] text-[20px] font-bold text-[var(--brand-red)] text-900 leading-snug">
              {product.name}
            </h3>
            <p className="font-['Lora'] text-[16px] font-semibold text-[var(--brand-red)] text-900 shrink-0">
              {product.price} kr
            </p>
          </div>
          <p className="text-[13px] text-[#565D6DFF] text-500 leading-snug line-clamp-3">
            {product.description.length > 80
              ? `${product.description.slice(0, 90)}...`
              : product.description}
          </p>
        </div>
        <button onClick={() => onSelect(product.id)} className="mt-3 text-[var(--brand-red)] text-[13px] font-medium transition-colors duration-200 hover:cursor-pointer">
          Läs Mer <ChevronRight className="w-4 h-4 inline-block ml-1 text-[var(--brand-red)] " /> 
        </button>
      </div>
    </article>
  )
}
