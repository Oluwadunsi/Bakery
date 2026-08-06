import { MapPin, Phone, Mail } from 'lucide-react'
import  bread from "../assets/pattern/bread.svg";
import  wheat from "../assets/pattern/wheat.svg";
import  facebook from "../assets/socialMedia/facebook.svg";
import  instagram from "../assets/socialMedia/video.svg";

export default function Footer() {
  return (
    <footer id="footer" className="relative overflow-hidden bg-[var(--brand-red)] text-white w-screen">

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

      <div className="relative grid grid-cols-1 text-left justify-left sm:grid-cols-3 gap-8 px-[8%] py-10">

        {/* Kontakt */}
        <div>
          <h3 className="font-bold text-[15px] mb-4">Kontakt</h3>
          <ul className="space-y-2 text-[13px]">
            <li className="flex items-center gap-2">
              <MapPin size={14} />
              <a href="https://www.google.com/maps/search/?api=1&query=Borgm%C3%A4staregatan+3%2C+Karlskrona" target="_blank" rel="noreferrer" className="underline hover:opacity-80">
                Borgmästaregatan 3, Karlskrona
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={14} />
              <a href="tel:+4645515600" className="underline hover:opacity-80">0455-156 00</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} />
              <a href="mailto:embagarparet@yahoo.se" className="underline hover:opacity-80">
                embagarparet@yahoo.se
              </a>
            </li>
          </ul>
        </div>

        {/* Öppettider */}
        <div>
          <h3 className="font-bold text-[15px] mb-4">Öppettider</h3>
          <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-[13px]">
            <span>Måndag–Fredag (Brödbutik)</span>  <span>06:30 – 17:00</span>
            <span>Måndag–Fredag (Café)</span>  <span>10:00 – 17:00</span>
            <span>Lördagar (Brödbutik)</span>  <span>06:30 – 14:00</span>
            <span>Lördagar (Café)</span>  <span>10:00 – 14:00</span>
            <span>Söndagar</span>  <span>Stängt</span>
          </div>
        </div>

        {/* Följ Oss */}
        <div>
          <h3 className="font-bold text-[15px] mb-4">Följ oss</h3>
          <div className="flex gap-4 text-[24px] text-left justify-left ">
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
        © 2026 Systrarna Lindqvist. Alla rättigheter förbehållna.
      </div>
    </footer>
  )
}
