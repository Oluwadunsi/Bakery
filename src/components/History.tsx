import historyImg from "../assets/bakery_history.jpg";

export default function History() {
  return (
    <section id="history" className="py-16 px-4 sm:px-[8%] flex flex-col sm:flex-row gap-10 items-center">

      {/* Left */}
      <div className="flex flex-col gap-5 flex-1">
        <span className="self-start text-[11px] uppercase tracking-[0.08em] text-[var(--brand-red)] border border-[var(--brand-red)]/30 bg-[var(--brand-red)]/5 px-3 py-1 rounded-full">
          Vår Historia
        </span>

        <h2 className="font-['Lora'] text-[32px] sm:text-[40px] font-bold text-[var(--brand-red)] leading-[1.2]">
          Traditionellt bageri med rötterna i hantverket
        </h2>

        <p className="text-[14px] text-gray-500 leading-relaxed">
          Systrarna Lindqvist startades som ett litet familjebageri på hörnet av Stortorget. Idag, tre generationer senare, bakar vi fortfarande efter samma grundprinciper: tid, tålamod och de bästa råvarorna vi kan hitta i Blekinge.
        </p>

        <blockquote className="border-l-2 border-[var(--brand-red)] pl-5">
          <p className="font-['Lora'] text-[15px] italic text-gray-600 leading-relaxed mb-2">
            "Brödet är själen i varje måltid. Därför låter vi våra surdegar jäsa i minst 24 timmar för att utveckla maximal smak och karaktär."
          </p>
          <cite className="text-[12px] font-semibold text-[var(--brand-red)] not-italic">
            — Anna & Maria Lindqvist
          </cite>
        </blockquote>

      </div>

      {/* Right — image */}
      <img
        src={historyImg}
        alt="Nybakat bröd"
        className="w-full sm:w-[420px] h-[320px] sm:h-[440px] object-cover rounded-[24px] shrink-0"
      />

    </section>
  )
}