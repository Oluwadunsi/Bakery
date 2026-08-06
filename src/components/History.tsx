import historyImg from "../assets/bakery_history-optimized.webp";

export default function History() {
  return (
    <section id="history" className="py-16 px-4 sm:px-[8%] flex flex-col sm:flex-row gap-10 items-center">

      {/* Left */}
      <div className="flex flex-col gap-5 flex-1">
        <span className="self-start text-[11px] uppercase tracking-[0.08em] text-[var(--brand-red)] border border-[var(--brand-red)]/30 bg-[var(--brand-red)]/5 px-3 py-1 rounded-full">
          Vår historia
        </span>

        <h2 className="font-['Lora'] text-[32px] sm:text-[40px] font-bold text-[var(--brand-red)] leading-[1.2]">
          Traditionellt bageri med rötterna i hantverket
        </h2>

        <p className="text-[14px] text-gray-500 leading-relaxed">
          Systrarna Lindqvist Café & Surdegsbageri grundades i Karlskrona den 9 september 1994 av systrarna Lindqvist, som byggde upp verksamheten som ett traditionellt lokalt kafé. År 2007 togs företaget över av Martin och Elenor Persson, vilket startade en stor förvandling mot hållbarhet. Till år 2010 gick de över till att enbart använda ekologiskt mjöl och råvaror, och år 2013 installerade de en traditionell stenugn för att helt ställa om till ett hantverksbageri med fokus på surdeg.
        </p>

        <blockquote className="border-l-2 border-[var(--brand-red)] pl-5">
          <p className="font-['Lora'] text-[15px] italic text-gray-600 leading-relaxed mb-2">
            "Bröd är vår stora passion och en stenugn känns mer genuint."
          </p>
          <cite className="text-[12px] font-semibold text-[var(--brand-red)] not-italic">
            — Martin Persson och Elenor Fristedt
          </cite>
        </blockquote>

      </div>

      {/* Right — image */}
      <img
        src={historyImg}
        alt="Nybakat bröd"
        loading="lazy"
        className="w-full sm:w-[420px] h-[320px] sm:h-[440px] object-cover rounded-[24px] shrink-0"
      />

    </section>
  )
}
