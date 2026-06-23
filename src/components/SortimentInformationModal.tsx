import { X } from 'lucide-react'
import type { Product } from '../data/types.ts'
import placeholder from '../assets/placeholder.svg'
import products from '../data/products.json'

export default function ProductModal({ id, onClose }: { id: number, onClose: () => void }) {
  const product = products.find((p) => p.id === id) as Product

  if (!product) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" onClick={onClose} />

      <div className="fixed z-50 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-[650px] h-[80vh] bg-white rounded-[24px] shadow-[0_20px_60px_rgba(0,0,0,0.15)] overflow-hidden">
        <div className="flex flex-col sm:flex-row">
            <div className="relative flex w-full h-[25vh] sm:w-[50%] sm:h-[80vh] shrink-0">
                {/* X mark visible only on mobile */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 z-10 sm:hidden rounded-full bg-white/80 p-2 text-gray-600 backdrop-blur-sm hover:text-gray-700"
                >
                    <X size={18} />
                </button>

                <img
                    src={placeholder}
                    alt={product.name}
                    className="w-full h-[25vh] sm:h-full object-cover"
                />
            </div>

          <div className="flex flex-col gap-4 p-6 flex-1">
            <button onClick={onClose} className="hidden sm:block self-end text-gray-400 hover:text-gray-700 transition-colors">
              <X size={18} />
            </button>

            <div className="flex sm:flex-col sm:gap-1 items-center sm:items-start justify-between">
              <h2 className="font-['Lora'] text-[24px] sn:text-[22px] text-[var(--brand-red)] font-bold leading-relaxed">{product.name}</h2>
              <p className="font-['Lora'] text-[24px] sm:text-[20px] font-semibold sm:text-[#171A1FFF] text-[var(--brand-red)] sm:text-600 leading-relaxed">{product.price} kr</p>
            </div>
            
            <div>
                <p className="text-[11px] uppercase tracking-widest text-[var(--brand-red)] text-600 mb-2">Beskrivning</p>
                <p className="text-[13px] text-gray-500 leading-relaxed">{product.description}</p>
            </div>
            
            <hr className="border-t border-gray-200 my-2" />

            <div>
              <p className="text-[11px] uppercase tracking-widest text-gray-400 mb-2">Ingredienser</p>
              <p className="text-[12px] text-gray-500">{product.ingredients.join(', ')}</p>
            </div>

            {product.allergens?.length > 0 && (
              <div>
                <p className="text-[11px] uppercase tracking-widest text-gray-400 mb-2">Allergener</p>
                <div className="flex flex-wrap gap-2">
                  {product.allergens.map((a) => (
                    <span key={a} className="text-[11px] border border-[var(--brand-red)]/30 text-[var(--brand-red)] px-3 py-0.5 rounded-full">{a}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}