import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteFooter, SiteHeader, SiteSearchForm } from "@/components/stays/SiteChrome";
import { StayCard } from "@/components/stays/StayCard";
import { districtSlug, stayBySlug, stays, tierLabels } from "@/data/stays";
import { affiliateUrl } from "@/config";

export const Route = createFileRoute("/hotel/$slug")({
  loader: ({ params }) => {
    const stay = stayBySlug(params.slug);
    if (!stay) throw notFound();
    return { stay };
  },
  head: ({ loaderData }) => {
    const stay = loaderData?.stay;
    if (!stay) return { meta: [{ title: "Stay not found — booklisbon" }] };
    const title = `${stay.name} — ${stay.neighborhood}, Lisbon | booklisbon`;
    const description = stay.highlight;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: HotelPage,
});

function HotelPage() {
  const { stay } = Route.useLoaderData();
  const district = districtSlug(stay.district);
  const nearby = stays.filter((s) => s.district === stay.district && s.id !== stay.id);
  const more = nearby.length > 0 ? nearby : stays.filter((s) => s.neighborhood === stay.neighborhood && s.id !== stay.id);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader><SiteSearchForm /></SiteHeader>

      <main className="mx-auto max-w-6xl px-4 py-6 md:px-8 md:py-10">
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <Link to="/" className="hover:underline">All stays</Link>
          <span aria-hidden="true">/</span>
          <Link to="/district/$district" params={{ district }} className="hover:underline">{stay.district}</Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">{stay.name}</span>
        </nav>

        <article className="grid gap-6 md:grid-cols-2 md:gap-10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg border">
            <img src={stay.image} alt={`Illustrative accommodation; not ${stay.name}`} className="size-full object-cover" />
            <span className="absolute bottom-2 left-2 rounded-sm bg-background/90 px-2 py-1 text-[10px] text-muted-foreground">Illustrative photo</span>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{tierLabels[stay.tier]} · {stay.neighborhood}</p>
            <h1 className="mt-2 font-display text-3xl leading-tight md:text-4xl">{stay.name}</h1>
            <p className="mt-3 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
              {stay.stars !== null ? (
                <>
                  <span className="flex items-center gap-0.5" aria-hidden="true">
                    {Array.from({ length: stay.stars }, (_, i) => (
                      <Star key={i} className="size-3.5 fill-amber-500 text-amber-500" />
                    ))}
                  </span>
                  Official {stay.stars}-star hotel
                </>
              ) : (
                "No official star rating"
              )}
              <span aria-hidden="true">·</span>
              <Link to="/district/$district" params={{ district }} className="underline underline-offset-2 hover:text-foreground">{stay.district}</Link>
            </p>

            <p className="mt-4 font-display text-lg leading-snug">{stay.highlight}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{stay.description}</p>

            <p className="mt-6 text-sm text-muted-foreground">From <span className="font-display text-2xl text-foreground">€{stay.price}</span> / night</p>

            <div className="mt-4 flex flex-wrap gap-2">
              <Button asChild className="h-auto py-2.5">
                <a href={affiliateUrl(stay.bookingUrl)} target="_blank" rel="noopener noreferrer">Check Availability<ArrowUpRight /></a>
              </Button>
              <Button asChild variant="outline" className="h-auto py-2.5">
                <Link to="/district/$district" params={{ district }}>Stays in {stay.district}</Link>
              </Button>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">Prices are indicative starting rates. The partner confirms the final price when you book.</p>
          </div>
        </article>

        <section className="mt-10">
          <h2 className="font-display text-2xl">Amenities</h2>
          <ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
            {stay.amenities.map((a) => (
              <li key={a} className="flex items-center gap-2"><Check className="size-4 shrink-0 text-primary" />{a}</li>
            ))}
          </ul>
        </section>

        {more.length > 0 && (
          <section className="mt-12" aria-label="More stays nearby">
            <h2 className="font-display text-2xl">More stays in {stay.district}</h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {more.map((s) => (
                <StayCard key={s.id} stay={s} priority={false} />
              ))}
            </div>
          </section>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
