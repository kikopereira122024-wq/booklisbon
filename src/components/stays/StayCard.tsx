import { Link } from "@tanstack/react-router";
import { MapPin, ArrowUpRight, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { districtSlug, tierLabels, type Stay } from "@/data/stays";
import { affiliateUrl } from "@/config";

export function StayCard({ stay, priority }: { stay: Stay; priority: boolean }) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-lg border bg-card transition hover:shadow-[var(--shadow-warm)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={stay.image} alt={`Illustrative accommodation; not ${stay.name}`} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} className="size-full object-cover transition duration-500 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none" />
        <Link
          to="/district/$district"
          params={{ district: districtSlug(stay.district) }}
          title={`All stays in ${stay.district}`}
          className="absolute left-3 top-3 flex items-center gap-1 rounded-md bg-background/95 px-2 py-1 text-xs font-medium hover:bg-background"
        >
          <MapPin className="size-3" />{stay.neighborhood}
        </Link>
        <span className="absolute bottom-2 left-2 rounded-sm bg-background/90 px-2 py-1 text-[10px] text-muted-foreground">Illustrative photo</span>
        {stay.stars !== null ? (
          <span
            className="absolute bottom-2 right-2 flex items-center gap-1 rounded-md bg-background/95 px-2 py-1 text-xs font-semibold shadow-sm"
            aria-label={`Official ${stay.stars}-star hotel`}
          >
            {stay.stars}
            <Star className="size-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
          </span>
        ) : (
          <span className="absolute bottom-2 right-2 rounded-md bg-background/95 px-2 py-1 text-[10px] font-medium text-muted-foreground shadow-sm">
            No official stars
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="flex items-center gap-1.5 text-xs font-medium text-primary"><Sparkles className="size-3.5" />{tierLabels[stay.tier]}</p>
        <h3 className="font-display text-xl leading-snug">
          <Link to="/hotel/$slug" params={{ slug: stay.id }} className="underline-offset-4 hover:underline">{stay.name}</Link>
        </h3>
        <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{stay.highlight}</p>
        <p className="mt-3 text-xs text-muted-foreground">From <span className="text-lg font-semibold text-foreground">€{stay.price}</span> / night</p>
        <div className="mt-3 flex flex-wrap gap-2 border-t pt-4">
          <Button asChild variant="outline" size="sm">
            <Link to="/hotel/$slug" params={{ slug: stay.id }}>Details</Link>
          </Button>
          <Button asChild size="sm" className="flex-1 px-2"><a href={affiliateUrl(stay.bookingUrl)} target="_blank" rel="noopener noreferrer">Check Availability<ArrowUpRight /></a></Button>
        </div>
      </div>
    </article>
  );
}
