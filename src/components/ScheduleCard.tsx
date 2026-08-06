import { useState } from 'react';
import { Bike, CalendarDays, Clock3, MapPin } from 'lucide-react';
import { breadBikeSchedule } from '../data/breadBikeSchedule';

export default function ScheduleCard() {
  const [activeRouteId, setActiveRouteId] = useState(breadBikeSchedule.routes[0].id);
  const activeRoute = breadBikeSchedule.routes.find((route) => route.id === activeRouteId)
    ?? breadBikeSchedule.routes[0];

  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const firstDayOfYear = new Date(currentYear, 0, 1);
  const currentWeek = Math.ceil(
    ((currentDate.getTime() - firstDayOfYear.getTime()) / 86_400_000
      + firstDayOfYear.getDay() + 1) / 7,
  );
  const isCurrentSchedule = currentYear === breadBikeSchedule.year;
  const isClosure = isCurrentSchedule
    && currentWeek >= breadBikeSchedule.closureWeeks.start
    && currentWeek <= breadBikeSchedule.closureWeeks.end;
  const isRunning = isCurrentSchedule
    && currentWeek >= breadBikeSchedule.activeWeeks.start
    && currentWeek <= breadBikeSchedule.activeWeeks.end;

  return (
    <aside className="flex w-full flex-col rounded-[32px] border border-white/40 bg-white/75 p-5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-[14px] xl:max-w-[500px] xl:p-7 xl:py-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[12px] uppercase tracking-[0.12em] text-gray-500">Hitta brödcykeln</p>
          <h2 className="mt-2 font-['Lora'] text-[25px] font-bold leading-tight text-[var(--brand-red)]">
            {breadBikeSchedule.label}
          </h2>
        </div>
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--brand-red)] text-white">
          <Bike aria-hidden="true" className="h-5 w-5" />
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-b border-[var(--brand-red)]/15 pb-4 text-[13px] font-medium text-gray-600">
        <span className="flex items-center gap-1.5">
          <CalendarDays aria-hidden="true" className="h-3.5 w-3.5 text-[var(--brand-red)]" />
          {breadBikeSchedule.operatingDays}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock3 aria-hidden="true" className="h-3.5 w-3.5 text-[var(--brand-red)]" />
          {breadBikeSchedule.operatingWeeks}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 rounded-full bg-white/55 p-1" role="tablist" aria-label="Välj brödcykelrutt">
        {breadBikeSchedule.routes.map((route) => (
          <button
            key={route.id}
            id={`${route.id}-tab`}
            type="button"
            role="tab"
            aria-selected={route.id === activeRoute.id}
            aria-controls={`${route.id}-route`}
            onClick={() => setActiveRouteId(route.id)}
            className={`rounded-full px-3 py-2.5 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-red)] ${
              route.id === activeRoute.id
                ? 'bg-white text-[var(--brand-red)] shadow-sm'
                : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            {route.name}
          </button>
        ))}
      </div>

      <section
        id={`${activeRoute.id}-route`}
        role="tabpanel"
        aria-labelledby={`${activeRoute.id}-tab`}
        className="mt-5"
      >
        <div className="mb-4 flex items-baseline justify-between gap-2">
          <h3 className="text-[15px] font-bold text-gray-800">{activeRoute.name}</h3>
          <p className="whitespace-nowrap text-[13px] font-medium text-gray-500">
            {activeRoute.startTime}–{activeRoute.endTime}
          </p>
        </div>

        <ol className="space-y-3 border-l border-dashed border-[var(--brand-red)]/35 pl-4">
          {activeRoute.stops.map((stop) => (
            <li key={stop.id} className="relative grid grid-cols-[1fr_auto] gap-3">
              <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[var(--brand-red)]" />
              <div>
                <p className="text-[13px] font-semibold leading-tight text-gray-800">{stop.area}</p>
                <p className="mt-1 flex items-start gap-1 text-[12px] leading-tight text-gray-500">
                  <MapPin aria-hidden="true" className="mt-0.5 h-3 w-3 shrink-0" />
                  {stop.location}
                </p>
              </div>
              <p className="whitespace-nowrap text-right text-[12px] font-semibold tabular-nums text-[var(--brand-red)]">
                {stop.startTime}
                <span className="block font-normal text-gray-400">{stop.endTime}</span>
              </p>
            </li>
          ))}
        </ol>
      </section>

      {isClosure && breadBikeSchedule.closureNotice && (
        <p className="mt-6 rounded-xl bg-amber-50 px-3 py-2 text-[11px] text-amber-900">
          {breadBikeSchedule.closureNotice}
        </p>
      )}

      {isRunning && (
        <p className="mt-6 rounded-xl bg-green-50 px-3 py-2 text-[11px] font-medium text-green-900">
          Brödcyklarna kör {breadBikeSchedule.operatingDays.toLowerCase()} till och med vecka {breadBikeSchedule.activeWeeks.end}.
        </p>
      )}
    </aside>
  );
}
