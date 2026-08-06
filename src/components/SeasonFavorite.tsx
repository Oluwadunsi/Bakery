import { useState } from 'react'
import type { SeasonalProduct } from '../data/types.ts'
import placeholder from '../assets/placeholder.svg'
import { ChevronLeft, ChevronRight, CircleCheck } from 'lucide-react'
import { AnimatePresence, motion } from "framer-motion";


export default function SeasonFavorite({ items }: { items: SeasonalProduct[] }) {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((i) => (i === 0 ? items.length - 1 : i - 1))
  const next = () => setCurrent((i) => (i === items.length - 1 ? 0 : i + 1))

  const item = items[current]

  return (
    <section id="seasonal" className="py-16 px-4 bg-[#FAFAFBFF] sm:px-[8%]">
      <h2 className="font-['Lora'] italic  text-[28px] sm:text-[36px] font-bold text-[var(--brand-red)] text-900 mb-8">
        Säsongens favoriter
      </h2>

      <AnimatePresence mode="wait">
        <motion.div
          key={item.name}
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.98 }}
          transition={{
            duration: 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-col sm:flex-row"
        >
        {/* Image */}
        <div className="w-full sm:h-[270px] overflow-hidden rounded-[24px] sm:w-[280px] shrink-0 relative border border-gray-100 shadow-[0px_0px_2px_rgba(23,26,31,0.08),0px_8.5px_13.75px_rgba(23,26,31,0.22)]">
          <img
            src={item.image || placeholder}
            alt={item.name}
            loading="lazy"
            className="w-full h-[220px] sm:h-full object-cover"
          />
          <span className="absolute top-2 left-3 bg-[#F5A623] text-white text-[10px] font-semibold px-3 py-1 rounded-full">
            {item.badge}
          </span>
        </div>

        {/* Content */}
        <div className="flex flex-col justify-center p-6 sm:p-10 gap-4 flex-1">
          <h3 className="font-['Lora'] text-[22px] sm:text-[26px] font-bold text-[var(--brand-red)] leading-snug">
            {item.name}
          </h3>
          <p className="text-[13px] text-gray-500 leading-relaxed">
            {item.description}
          </p>

          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {item.perks.map((perk) => (
              <li key={perk} className="flex items-center gap-1.5 text-[12px] text-gray-500">
                <CircleCheck size={13} className="text-[var(--brand-red)] shrink-0" />
                {perk}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 mt-2">
{/*             <button className="bg-[var(--brand-red)] text-white text-[13px] font-medium px-6 py-2.5 rounded-full hover:bg-[var(--brand-red-hover)] transition-colors duration-200">
              Beställ nu
            </button> */}

            {/* Arrows + counter — only show if more than one item */}
            {items.length > 1 && (
              <div className="flex items-center gap-2 ml-auto">
                <span className="text-[12px] text-gray-400">{current + 1} / {items.length}</span>
                <button aria-label="Föregående säsongsprodukt" onClick={prev} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-[var(--brand-red-hover)] hover:text-[var(--brand-red)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-red)]">
                  <ChevronLeft size={15} />
                </button>
                <button aria-label="Nästa säsongsprodukt" onClick={next} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:border-[var(--brand-red-hover)] hover:text-[var(--brand-red)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-red)]">
                  <ChevronRight size={15} />
                </button>
              </div>
            )}
          </div>
        </div>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
