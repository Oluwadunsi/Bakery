
export default function Header() {
  return(
    <header className="relative z-10 flex items-center justify-between mx-auto mt-4 w-[88%] px-5 py-2.5 bg-white/80 rounded-full border border-white/20 shadow-[0px_0px_2px_rgba(23,26,31,0.08),0px_1px_2.5px_rgba(23,26,31,0.07)] backdrop-blur-[12px]">
      <button className="flex items-center gap-2">
        <img src="/logo.png" alt="Logo" className="w-8 h-8" />
        <span className="font-['Lora'] text-[17px] font-bold text-[#DF2050]">Systrarna Lindqvist</span>
      </button>

      <ul className="flex items-center gap-6 list-none m-0 p-0">
        <li><a href="#home" className="text-[13px] text-gray-700 no-underline hover:text-[#DF2050]">Start</a></li>
        <li><a href="#sortiment" className="text-[13px] text-gray-700 no-underline hover:text-[#DF2050]">Sortiment</a></li>
        <li><a href="#seasonal" className="text-[13px] text-gray-700 no-underline hover:text-[#DF2050]">Säsongens Favoriter</a></li>
        <li><a href="#about" className="text-[13px] text-gray-700 no-underline hover:text-[#DF2050]">Om Oss</a></li>
      </ul>

      <button className="text-[13px] border border-[#DF2050] text-[#DF2050] px-5 py-2 rounded-full hover:bg-[#DF2050] hover:text-white transition-colors duration-200">
        Kontakt
      </button>
    </header>
  )
}