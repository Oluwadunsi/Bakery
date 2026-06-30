import {useState} from 'react';
import {Menu, X } from 'lucide-react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return(
  <div>    
    <header id="header" className="relative z-10 flex items-center justify-between mx-auto mt-4 w-[88%] px-5 py-2.5 bg-white/80 rounded-full border border-white/20 shadow-[0px_0px_2px_rgba(23,26,31,0.08),0px_1px_2.5px_rgba(23,26,31,0.07)] backdrop-blur-[12px]">
      <button className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-[var(--brand-red)] flex items-center justify-center text-white font-bold">
          SL
        </div>
        {/* <img src="" alt="Logo" className="w-8 h-8" /> */}
        <span className="font-['Lora'] text-[17px] font-bold text-[var(--brand-red)]">Systrarna Lindqvist</span>
      </button>
      
      {/*Desktop Menu */}

      <ul className="hidden sm:flex items-center gap-6 list-none m-0 p-0">
        <li><a href="#start" className="text-[13px] text-gray-700 no-underline hover:text-[var(--brand-red)] transition-colors duration-200">Start</a></li>
        <li><a href="#sortiment" className="text-[13px] text-gray-700 no-underline hover:text-[var(--brand-red)] transition-colors duration-200">Sortiment</a></li>
        <li><a href="#seasonal" className="text-[13px] text-gray-700 no-underline hover:text-[var(--brand-red)] transition-colors duration-200">Säsongens Favoriter</a></li>
        <li><a href="#history" className="text-[13px] text-gray-700 no-underline hover:text-[var(--brand-red)] transition-colors duration-200">Om Oss</a></li>
      </ul>

      <div>
        <button className="hidden sm:flex text-[13px] border border-[var(--brand-red)] text-[var(--brand-red)] px-5 py-2 rounded-full hover:bg-[var(--brand-red)] hover:text-white transition-colors duration-200">
          Kontakt
        </button>

        {/* Mobile Menu HamburgerButton */}
        <button
            className="sm:hidden text-[var(--brand-red)]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>

    {/* Mobile dropdown */}
      {menuOpen && (
        <div className="absolute sm:hidden w-[50%] right-0 mt-2 mr-6 bg-white/70 backdrop-blur-[0px] text-right rounded-2xl border border-white/20 shadow-[0px_4px_16px_rgba(0,0,0,0.10)] px-5 py-4">
          <ul className="flex flex-col gap-4 list-none m-0 p-0">
            <li><a href="#start" onClick={() => setMenuOpen(false)} className="text-[14px] text-[var(--brand-red)]-700 no-underline">Start</a></li>
            <li><a href="#sortiment" onClick={() => setMenuOpen(false)} className="text-[14px] text-[var(--brand-red)]-700 no-underline">Sortiment</a></li>
            <li><a href="#seasonal" onClick={() => setMenuOpen(false)} className="text-[14px] text-[var(--brand-red)]-700 no-underline">Säsongens Favoriter</a></li>
            <li><a href="#history" onClick={() => setMenuOpen(false)} className="text-[14px] text-[var(--brand-red)]-700 no-underline">Om Oss</a></li>
          </ul>
        </div>
      )}

  </div>  

  )
}