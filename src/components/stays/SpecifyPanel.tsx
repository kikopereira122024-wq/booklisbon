import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  amenityOptions,
  districtCounts,
  lisbonDistricts,
  starOptions,
  type Stars,
  type StayOptions,
} from "@/data/stays";

interface SpecifyPanelProps {
  open: boolean;
  options: StayOptions;
  onChange: (next: StayOptions) => void;
}

function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function toPrice(value: string): number | null {
  if (value.trim() === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

function toStars(value: string): Stars | null {
  if (value === "") return null;
  const parsed = Number(value);
  return starOptions.find((star) => star === parsed) ?? null;
}

const boxClass =
  "w-full rounded-md border bg-background px-3 py-2.5 text-sm outline-hidden focus:ring-2 focus:ring-ring";

export function SpecifyPanel({ open, options, onChange }: SpecifyPanelProps) {
  function setMinStars(value: string) {
    const minStars = toStars(value);
    const maxStars = minStars !== null && options.maxStars !== null && options.maxStars < minStars ? minStars : options.maxStars;
    onChange({ ...options, minStars, maxStars });
  }

  function setMaxStars(value: string) {
    const maxStars = toStars(value);
    const minStars = maxStars !== null && options.minStars !== null && options.minStars > maxStars ? maxStars : options.minStars;
    onChange({ ...options, minStars, maxStars });
  }

  function setMinPrice(value: string) {
    const minPrice = toPrice(value);
    const maxPrice = minPrice !== null && options.maxPrice !== null && options.maxPrice < minPrice ? minPrice : options.maxPrice;
    onChange({ ...options, minPrice, maxPrice });
  }

  function setMaxPrice(value: string) {
    const maxPrice = toPrice(value);
    const minPrice = maxPrice !== null && options.minPrice !== null && options.minPrice > maxPrice ? maxPrice : options.minPrice;
    onChange({ ...options, minPrice, maxPrice });
  }

  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none",
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
      )}
    >
      <div className="overflow-hidden">
        <div id="specify-panel" className="max-h-[70svh] space-y-6 overflow-y-auto rounded-lg border bg-card p-5">
          <p className="text-sm text-muted-foreground">
            Choose which districts you want, plus the price range, stars and amenities. The listings below update as you pick.
          </p>

          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Official stars</legend>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1 block text-xs text-muted-foreground">From</span>
                <select
                  aria-label="Minimum stars"
                  value={options.minStars ?? ""}
                  onChange={(e) => setMinStars(e.target.value)}
                  className={boxClass}
                >
                  <option value="">Any</option>
                  {starOptions.map((star) => <option key={star} value={star}>{star} stars</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs text-muted-foreground">To</span>
                <select
                  aria-label="Maximum stars"
                  value={options.maxStars ?? ""}
                  onChange={(e) => setMaxStars(e.target.value)}
                  className={boxClass}
                >
                  <option value="">Any</option>
                  {starOptions.map((star) => <option key={star} value={star}>{star} stars</option>)}
                </select>
              </label>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Official hotel star ratings. One stay has no official rating, so it is hidden when you pick stars.
            </p>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-sm font-semibold">District in Lisbon</legend>
            <div
              role="group"
              aria-label="Lisbon districts"
              className="max-h-56 overflow-y-auto rounded-md border bg-background p-1.5"
            >
              {lisbonDistricts.map((district) => {
                const count = districtCounts[district] ?? 0;
                const active = options.districts.includes(district);
                return (
                  <button
                    key={district}
                    type="button"
                    aria-pressed={active}
                    aria-label={`${district}, ${count} ${count === 1 ? "stay" : "stays"}`}
                    onClick={() => onChange({ ...options, districts: toggle(options.districts, district) })}
                    className={cn(
                      "relative flex w-full items-center rounded-md px-3 py-2 pr-9 text-left text-sm transition hover:bg-muted focus-visible:bg-muted",
                      active && "bg-primary text-primary-foreground hover:bg-primary/90",
                      !active && count === 0 && "text-muted-foreground",
                    )}
                  >
                    <span>{district}</span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute right-1.5 top-1.5 flex size-5 items-center justify-center rounded-full text-[10px] font-semibold tabular-nums",
                        active
                          ? "bg-primary-foreground text-primary"
                          : count > 0
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted text-muted-foreground",
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              All 24 districts of Lisbon. Pick as many as you want. Empty ones have no stays yet.
            </p>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Price per night</legend>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1 block text-xs text-muted-foreground">From</span>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">€</span>
                  <input
                    type="number"
                    min={0}
                    inputMode="numeric"
                    placeholder="Any"
                    value={options.minPrice ?? ""}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className={cn(boxClass, "pl-7")}
                  />
                </div>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs text-muted-foreground">To</span>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">€</span>
                  <input
                    type="number"
                    min={0}
                    inputMode="numeric"
                    placeholder="Any"
                    value={options.maxPrice ?? ""}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className={cn(boxClass, "pl-7")}
                  />
                </div>
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-2 text-sm font-semibold">Amenities</legend>
            <div className="flex flex-wrap gap-2">
              {amenityOptions.map((amenity) => {
                const active = options.amenities.includes(amenity.id);
                return (
                  <Button
                    key={amenity.id}
                    type="button"
                    size="sm"
                    variant={active ? "default" : "outline"}
                    aria-pressed={active}
                    className="h-auto min-h-8 py-2"
                    onClick={() => onChange({ ...options, amenities: toggle(options.amenities, amenity.id) })}
                  >
                    {amenity.label}
                  </Button>
                );
              })}
            </div>
          </fieldset>
        </div>
      </div>
    </div>
  );
}
