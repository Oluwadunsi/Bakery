import {Bike, Car, Store} from "lucide-react";

export default function ScheduleCard() {
  return (
    <div className="bg-white/65 w-fit h-full backdrop-blur-[14px] rounded-[32px] border border-white/40 shadow-[0px_8px_32px_rgba(0,0,0,0.12)] p-5 sm:p-8 flex flex-col gap-10">
      <p className="text-[11px] uppercase  text-gray-500">Hitta oss</p>

      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <Bike className="w-5 h-5 text-[var(--brand-red)]" />
          <div>
            <p className="text-[13px] font-semibold text-gray-800">Brödcykeln</p>
            <p className="text-[12px] text-gray-500">Mån & Ons - Centrum</p>
            <p className="text-[12px] text-gray-500">08:00 – 11:00</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Car className="w-5 h-5 text-[var(--brand-red)]" />
          <div>
            <p className="text-[13px] font-semibold text-gray-800">Brödbilen</p>
            <p className="text-[12px] text-gray-500">Fre - Ronneby & Karlshamn</p>
            <p className="text-[12px] text-gray-500">09:00 – 13:00</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Store className="w-5 h-5 text-[var(--brand-red)]" />
          <div>
            <p className="text-[13px] font-semibold text-gray-800">Butiken</p>
            <p className="text-[12px] text-gray-500">Stortorget 1, Karlskrona</p>
            <p className="text-[12px] text-gray-500">Mån–Fre 07:00–17:00</p>
          </div>
        </div>
      </div>
    </div>
  )
}