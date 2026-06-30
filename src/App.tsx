import './App.css'
import {useState} from 'react';
import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import SortimentCard from './components/SortimentCard.tsx';
import {products} from './data/products';
import SeasonFavorite from './components/SeasonFavorite.tsx';
import {seasonProducts} from './data/seasonProducts.ts';
import breadBg from "./assets/artisan_bread_bg.jpg";
import History from './components/History.tsx';
import { Wheat, MoveRight } from 'lucide-react';
import SortimentInformationModal from './components/SortimentInformationModal.tsx';
import ScheduleCard from './components/ScheduleCard.tsx';


const LIMIT = 4;

function App() {
  const [showAll, setShowAll] = useState(false);
  const visibleProducts = showAll ? products : products.slice(0, LIMIT);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
    <>
      <main>
        <section
        id="start"
          className="relative min-h-screen w-full bg-cover bg-center flex flex-col"
          style={{ backgroundImage: `url(${breadBg})` }}
        >
          {/* image overlay*/}
          <div className="absolute inset-0 bg-black/25 pointer-events-none" />
         
          <Header />

          <div className="relative z-10 mt-50 flex-1 flex flex-col sm:flex-row gap-10 items-center px-4 sm:px-[8%] pb-10 sm:pb-20">
              <section className="bg-white/65 backdrop-blur-[14px] rounded-[32px] border border-white/40 shadow-[0px_8px_32px_rgba(0,0,0,0.12)] p-5 sm:p-8 max-w-[768px] w-full">
                <p className="text-[11px] uppercase tracking-[0.08em] text-gray-500 mb-3 border border-[var(--brand-red)]/30 bg-[var(--brand-red)]/0 px-3 py-1 rounded-full w-max">
                  Etablerat sedan 1948
                </p>
                <h1 className="font-['Lora'] sm:max-w-[610px] text-[20px] sm:text-[72px] mt-4 mb-3 font-bold text-[var(--brand-red)] text-900 leading-[0.8]">
                  Färskt bröd och nybakade bakverk i hjärtat av Karlskrona
                </h1>
                <p className="text-[12px] sm:text-[14px] text-gray-600 leading-relaxed mb-7">
                  Traditionellt hantverk, noggrant utvalda råvaror och nybakat varje dag. Välkommen in i doften av nystekt.
                </p>
                <div className="flex flex-wrap gap-3">
                  <button className="bg-[var(--brand-red)] text-white text-[13px] font-medium px-6 py-2.5 rounded-full hover:bg-[var(--brand-red-hover)] transition-colors duration-200">
                    Se Sortimentet
                  </button>
                  <button className="bg-[#FFFFFF] border border-[var(--brand-red)] text-[var(--brand-red)] text-[13px] font-medium px-6 py-2.5 rounded-full hover:bg-[var(--brand-red-hover)]/10 transition-colors duration-200">
                    Säsongens Favoriter
                  </button>
                </div>
              </section>

              <ScheduleCard />
            </div>

          {/* gradient overlay for image at the bottom */}
          <div className="absolute bottom-0 left-0 h-32 w-full bg-gradient-to-t from-white to-transparent pointer-events-none" />
        </section>

        {/* Sortiment */}
        <section>
          <div className="flex flex-col items-center gap-3 justify-center mt-16 mb-8">
            <Wheat className="w-8 h-8 mb-2 text-[var(--brand-red)]" />
            <h1 id='sortiment' className="font-['Lora'] text-[32px] sm:text-[48px] text-[var(--brand-red)] font-[700]">Vårt Sortiment</h1>
            <p className="font-['Inter'] text-[16px] sm:text-[18px] text-[#565D6DFF] w-[90%] max-w-[661px] text-center">Varje dag fyller vi våra korgar med allt från rustika surdegsbröd till de finaste bakverken. Allt bakat med kärlek på lokala råvaror.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-10 m-4 px-4 sm:px-[8%]">
            {visibleProducts.map((product) => (
              <SortimentCard key={product.id} product={product} onSelect={setSelectedId} />
            ))}
            {selectedId && <SortimentInformationModal id={selectedId} onClose={() => setSelectedId(null)} />}
          </div>

          {products.length > LIMIT && !showAll && (
            <div className="flex justify-center mt-6">
              <button
                onClick={() => setShowAll(true)}
                className="text-[var(--brand-red)] text-[16px] font-600 font-medium px-6 py-2.5 transition-colors duration-200 hover:cursor-pointer"
              >
                Visa hela listan <MoveRight className="w-10 h-4 inline-block ml-1 text-[var(--brand-red)]" /> 
              </button>
            </div>
          )}

          <SeasonFavorite items={seasonProducts} />

          <History />

        </section>

      </main>
      <Footer />
    </>
  )
}

export default App
