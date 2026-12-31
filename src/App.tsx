import { useState } from 'react';
import RouteMap from './components/RouteMap';
import {
  ChevronIcon,
  CloseIcon,
  LoopMark,
  MapPinIcon,
  RoadIcon,
  RouteIcon,
} from './components/Icons';
import { formatDuration, formatMiles, routes } from './data/routes';

export default function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selectedRoute = routes.find((route) => route.id === selectedId) ?? null;

  function selectRoute(id: string | null) {
    setSelectedId(id);
  }

  return (
    <div className="min-h-screen bg-charcoal text-white">
      <header className="flex h-[72px] shrink-0 items-center justify-between border-b border-white/[0.08] px-5 sm:px-7">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-white shadow-[0_5px_18px_rgba(230,57,70,0.18)]">
            <LoopMark className="h-6 w-6" />
          </div>
          <div>
            <div className="text-[15px] font-bold tracking-[0.16em] text-white">LV LOOPS</div>
            <div className="mt-0.5 text-[10px] tracking-[0.02em] text-zinc-500">Lehigh Valley, Pennsylvania</div>
          </div>
        </div>
        <div className="hidden items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-zinc-500 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Lehigh Valley Driving Routes
        </div>
      </header>

      <main className="flex min-h-[calc(100vh-72px)] flex-col lg:h-[calc(100vh-72px)] lg:min-h-0 lg:flex-row">
        <section className="relative order-1 h-[56vh] min-h-[400px] w-full shrink-0 lg:order-2 lg:h-auto lg:min-h-0 lg:flex-1">
          <RouteMap route={selectedRoute} />

          <label className="absolute left-4 right-4 top-20 z-[400] lg:hidden">
            <span className="sr-only">Choose a driving loop</span>
            <select
              value={selectedId ?? ''}
              onChange={(event) => selectRoute(event.target.value || null)}
              className="w-full appearance-none rounded-md border border-white/15 bg-[#1B1E21]/95 px-3 py-2.5 pr-9 text-xs font-medium text-white shadow-lg backdrop-blur-sm"
            >
              <option value="">Select a driving loop</option>
              {routes.map((route) => (
                <option key={route.id} value={route.id}>
                  {route.name}
                </option>
              ))}
            </select>
            <ChevronIcon className="pointer-events-none absolute right-3 top-3 h-4 w-4 rotate-90 text-zinc-400" />
          </label>
        </section>

        <aside className="order-2 flex w-full shrink-0 flex-col border-t border-white/[0.08] bg-[#151719] lg:order-1 lg:h-full lg:min-h-0 lg:w-[350px] lg:overflow-y-auto lg:border-r lg:border-t-0 xl:w-[370px]">
          <div className="px-5 pb-5 pt-6 sm:px-6">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">Route discovery</p>
              <span className="text-[10px] font-medium tracking-[0.12em] text-zinc-600">07 loops</span>
            </div>
            <h1 className="mt-3 text-[22px] font-semibold tracking-[-0.025em] text-white">Find your next drive.</h1>
            <p className="mt-2 max-w-[270px] text-[13px] leading-5 text-zinc-400">
              Seven curated drives across the Lehigh Valley.
            </p>
          </div>

          <div className="px-3">
            <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-600">Choose a loop</p>
            <div className="space-y-1" role="group" aria-label="Driving loops">
              {routes.map((route, index) => {
                const isSelected = selectedId === route.id;
                return (
                  <button
                    key={route.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => selectRoute(route.id)}
                    className={`flex w-full items-center gap-3 rounded-md border px-3 py-3 text-left transition-colors ${
                      isSelected
                        ? 'border-accent/50 bg-accent/[0.08]'
                        : 'border-transparent hover:border-white/[0.06] hover:bg-white/[0.035]'
                    }`}
                  >
                    <span className={`w-5 shrink-0 text-[10px] font-semibold tabular-nums ${isSelected ? 'text-accent' : 'text-zinc-600'}`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block truncate text-[13px] font-medium ${isSelected ? 'text-white' : 'text-zinc-200'}`}>
                        {route.name}
                      </span>
                      <span className="mt-1 block truncate text-[10px] text-zinc-500">{route.area}</span>
                    </span>
                    <span className="shrink-0 text-[10px] tabular-nums text-zinc-500">{formatMiles(route.distanceMeters)} mi</span>
                    <ChevronIcon className={`h-3.5 w-3.5 shrink-0 ${isSelected ? 'text-accent' : 'text-zinc-600'}`} />
                  </button>
                );
              })}
            </div>
          </div>

          <section className="mt-6 border-t border-white/[0.08] px-5 py-5 sm:px-6 lg:mt-auto" aria-live="polite">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-500">Route details</p>
              {selectedRoute && (
                <button
                  type="button"
                  onClick={() => selectRoute(null)}
                  className="flex items-center gap-1 text-[10px] font-medium text-zinc-500 transition-colors hover:text-white"
                >
                  <CloseIcon className="h-3 w-3" />
                  Clear
                </button>
              )}
            </div>

            {selectedRoute ? (
              <div className="mt-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">Selected loop</p>
                    <h2 className="mt-1.5 text-[17px] font-semibold leading-6 tracking-[-0.02em] text-white">{selectedRoute.name}</h2>
                  </div>
                  <RouteIcon className="mt-1 h-5 w-5 shrink-0 text-zinc-600" />
                </div>
                <p className="mt-2 text-[12px] leading-5 text-zinc-400">{selectedRoute.description}</p>

                <div className="mt-4 grid grid-cols-2 overflow-hidden rounded-md border border-white/[0.09] bg-white/[0.025]">
                  <div className="p-3">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-500">Distance</p>
                    <p className="mt-1.5 text-[17px] font-semibold tabular-nums text-white">
                      {formatMiles(selectedRoute.distanceMeters)} <span className="text-[11px] font-normal text-zinc-500">mi</span>
                    </p>
                  </div>
                  <div className="border-l border-white/[0.09] p-3">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-zinc-500">Est. drive</p>
                    <p className="mt-1.5 text-[15px] font-semibold tabular-nums text-white">{formatDuration(selectedRoute.durationSeconds)}</p>
                  </div>
                </div>

                <dl className="mt-4 space-y-3">
                  <div className="flex gap-3">
                    <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                    <div>
                      <dt className="text-[10px] font-medium text-zinc-500">Start & finish</dt>
                      <dd className="mt-0.5 text-[12px] text-zinc-300">{selectedRoute.start}</dd>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <RouteIcon className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                    <div>
                      <dt className="text-[10px] font-medium text-zinc-500">General area</dt>
                      <dd className="mt-0.5 text-[12px] leading-5 text-zinc-300">{selectedRoute.area}</dd>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <RoadIcon className="mt-0.5 h-4 w-4 shrink-0 text-zinc-500" />
                    <div>
                      <dt className="text-[10px] font-medium text-zinc-500">Road characteristics</dt>
                      <dd className="mt-0.5 text-[12px] leading-5 text-zinc-300">{selectedRoute.roadCharacteristics}</dd>
                    </div>
                  </div>
                </dl>
                <p className="mt-4 border-t border-white/[0.07] pt-3 text-[10px] leading-4 text-zinc-600">
                  {selectedRoute.durationBasis}. Check local conditions before driving.
                </p>
              </div>
            ) : (
              <div className="mt-5 flex gap-3 rounded-md border border-white/[0.08] bg-white/[0.025] p-4">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-zinc-600" />
                <div>
                  <p className="text-[12px] font-medium text-zinc-300">Your next loop starts here.</p>
                  <p className="mt-1 text-[11px] leading-5 text-zinc-500">Select a route to see its distance, start point, and road notes.</p>
                </div>
              </div>
            )}
          </section>
        </aside>
      </main>
    </div>
  );
}
