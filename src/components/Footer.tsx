import { MapPin, Phone, Mail } from 'lucide-react'
import  bread from "../assets/pattern/bread.svg";
import  wheat from "../assets/pattern/wheat.svg";
import  facebook from "../assets/socialMedia/facebook.svg";
import  instagram from "../assets/socialMedia/video.svg";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--brand-red)] text-white w-screen">

      {/* Wheat imprint (top-left) */}
      <img
        src={wheat}
        alt=""
        aria-hidden="true"
        className="absolute -left-8 -top-6 w-34 h-34 opacity-[0.025] invert rotate-[-15deg]"
      />

      {/* Bread imprint (bottom-right) */}
      <img
        src={bread}
        alt=""
        aria-hidden="true"
        className="absolute -right-6 -bottom-6 w-52 h-52 opacity-[0.02] invert rotate-[8deg]"
      />

      <div className="relative grid grid-cols-1 text-center justify-center sm:grid-cols-3 gap-8 px-[8%] py-10">

        {/* Kontakt */}
        <div>
          <h3 className="font-bold text-[15px] mb-4">Kontakt</h3>
          <ul className="space-y-2 text-[13px]">
            <li className="flex items-center gap-2">
              <MapPin size={14} /> Stortorget 1, Karlskrona
            </li>
            <li className="flex items-center gap-2">
              <Phone size={14} /> 0455-123 45
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} />
              <a href="mailto:hej@systrarnalindqvist.se" className="underline hover:opacity-80">
                hej@systrarnalindqvist.se
              </a>
            </li>
          </ul>
        </div>

        {/* Öppettider */}
        <div>
          <h3 className="font-bold text-[15px] mb-4">Öppettider</h3>
          <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-[13px]">
            <span>Vardagar</span>  <span>07:00 – 18:00</span>
            <span>Lördagar</span>  <span>08:00 – 15:00</span>
            <span>Söndagar</span>  <span>09:00 – 14:00</span>
          </div>
        </div>

        {/* Följ Oss */}
        <div>
          <h3 className="font-bold text-[15px] mb-4">Följ Oss</h3>
          <div className="flex gap-4 text-[24px] text-center justify-center ">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:opacity-80">
              <img src={instagram} alt="Instagram" className="sm:w-6 sm:h-6 w-5 h-5 opacity-90" />
            </a>
            <a href="https://facebook.com/systrarnalindqvist" target="_blank" rel="noreferrer" className="hover:opacity-80">
              <img src={facebook} alt="Facebook" className="sm:w-6 sm:h-6 w-5 h-5 opacity-90" />
            </a>
          </div>
        </div>

      </div>

      <div className="border-t border-white/20 py-4 text-center text-[12px] text-white/70">
        © 2025 Systrarna Lindqvist. Alla rättigheter förbehållna.
      </div>
    </footer>
  )
}