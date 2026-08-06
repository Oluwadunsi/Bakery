import {useState} from 'react';
import {Menu, X } from 'lucide-react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return(
  <div className="relative z-30">    
    <header id="header" className="relative z-10 flex items-center justify-between mx-auto mt-4 w-[88%] px-5 py-2.5 bg-white/80 rounded-full border border-white/20 shadow-[0px_0px_2px_rgba(23,26,31,0.08),0px_1px_2.5px_rgba(23,26,31,0.07)] backdrop-blur-[12px]">
      <a href="#start" className="flex items-center gap-2" aria-label="Systrarna Lindqvist – gå till startsidan">
        <div className="w-8 h-8 rounded-full bg-[var(--brand-red)] flex items-center justify-center text-white font-bold">
          SL
        </div>
        {/* <img src="" alt="Logo" className="w-8 h-8" /> */}
        <span className="font-['Lora'] text-[17px] font-bold text-[var(--brand-red)]">Systrarna Lindqvist</span>
      </a>
      
      {/*Desktop Menu */}

      <ul className="hidden sm:flex items-center gap-6 list-none m-0 p-0">
        <li><a href="#start" className="text-[14px] text-gray-700 no-underline hover:text-[var(--brand-red)] transition-colors duration-200">Start</a></li>
        <li><a href="#sortiment" className="text-[14px] text-gray-700 no-underline hover:text-[var(--brand-red)] transition-colors duration-200">Sortiment</a></li>
        <li><a href="#seasonal" className="text-[14px] text-gray-700 no-underline hover:text-[var(--brand-red)] transition-colors duration-200">Säsongens Favoriter</a></li>
        <li><a href="#history" className="text-[14px] text-gray-700 no-underline hover:text-[var(--brand-red)] transition-colors duration-200">Om Oss</a></li>
      </ul>

      <div>
        <a href="#footer" className="hidden sm:flex text-[14px] border border-[var(--brand-red)] text-[var(--brand-red)] px-5 py-2 rounded-full hover:bg-[var(--brand-red)] hover:text-white transition-colors duration-200">
          Kontakt
        </a>

        {/* Mobile Menu HamburgerButton */}
        <button
            type="button"
            className="sm:hidden text-[var(--brand-red)]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Stäng meny" : "Öppna meny"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>

    {/* Mobile dropdown */}
      {menuOpen && (
        <nav id="mobile-navigation" aria-label="Mobilnavigation" className="absolute z-40 sm:hidden w-[70%] max-w-[300px] right-0 mt-2 mr-6 bg-white/95 backdrop-blur-[12px] text-right rounded-2xl border border-white/20 shadow-[0px_4px_16px_rgba(0,0,0,0.10)] px-5 py-4">
          <ul className="flex flex-col gap-4 list-none m-0 p-0">
            <li><a href="#start" onClick={() => setMenuOpen(false)} className="text-[14px] text-[var(--brand-red)] no-underline">Start</a></li>
            <li><a href="#sortiment" onClick={() => setMenuOpen(false)} className="text-[14px] text-[var(--brand-red)] no-underline">Sortiment</a></li>
            <li><a href="#seasonal" onClick={() => setMenuOpen(false)} className="text-[14px] text-[var(--brand-red)] no-underline">Säsongens favoriter</a></li>
            <li><a href="#history" onClick={() => setMenuOpen(false)} className="text-[14px] text-[var(--brand-red)] no-underline">Om oss</a></li>
            <li><a href="#footer" onClick={() => setMenuOpen(false)} className="text-[14px] font-semibold text-[var(--brand-red)] no-underline">Kontakt</a></li>
          </ul>
        </nav>
      )}

  </div>  

  )
}
