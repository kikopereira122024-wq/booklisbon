import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteFooter, SiteHeader, SiteSearchForm } from "@/components/stays/SiteChrome";
import { StayCard } from "@/components/stays/StayCard";
import { districtBySlug, districtCounts, districtSlug, lisbonDistricts, staysInDistrict } from "@/data/stays";
import { affiliateUrl } from "@/config";

export const Route = createFileRoute("/district/$district")({
  loader: ({ params }) => {
    const district = districtBySlug(params.district);
    if (!district) throw notFound();
    return { district };
  },
  head: ({ loaderData }) => {
    const district = loaderData?.district;
    if (!district) return { meta: [{ title: "District not found — booklisbon" }] };
    const title = `Hotels in ${district}, Lisbon | booklisbon`;
    const description = `Boutique hotels and stays in ${district}, one of the 24 districts of Lisbon. Official star ratings, amenities and indicative prices.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: DistrictPage,
});

function DistrictPage() {
  const { district } = Route.useLoaderData();
  const list = staysInDistrict(district);
  const bookingSearch = "https://www.agoda.com/city/lisbon-pt.html";
  const others = lisbonDistricts.filter((name) => name !== district);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader><SiteSearchForm /></SiteHeader>

      <main className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <Link to="/" className="hover:underline">All stays</Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">Districts</span>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">{district}</span>
        </nav>

        <section className="pb-6 pt-4 md:pb-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Lisbon district</p>
          <h1 className="font-display text-3xl leading-tight md:text-5xl">{district}</h1>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground md:text-base">
            {list.length === 0
              ? `We do not list a stay in ${district} yet. Check Agoda for hotels in Lisbon.`
              : `${list.length} ${list.length === 1 ? "stay" : "stays"} we list in ${district}, Lisbon.`}
          </p>
          <p className="mt-3">
            <a href={affiliateUrl(bookingSearch)} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary underline underline-offset-2">
              Search hotels in Lisbon on Agoda
            </a>
          </p>
        </section>

        <section className="min-w-0 pb-12" aria-label={`Stays in ${district}`}>
          {list.length === 0 ? (
            <div className="rounded-lg border bg-card p-8 text-center">
              <p className="font-display text-xl">No stays listed here yet.</p>
              <p className="mt-2 text-sm text-muted-foreground">Try another district below, or go back to all stays.</p>
              <Link to="/" className="mt-4 inline-block text-sm font-medium text-primary underline underline-offset-2">See all stays</Link>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((s, i) => <StayCard key={s.id} stay={s} priority={i < 3} />)}
            </div>
          )}
        </section>

        <section className="border-t pb-16 pt-8" aria-label="Other districts">
          <h2 className="font-display text-2xl">Other districts in Lisbon</h2>
          <nav aria-label="Other Lisbon districts" className="mt-4 flex flex-wrap gap-2">
            {others.map((name) => {
              const count = districtCounts[name] ?? 0;
              return (
                <Link
                  key={name}
                  to="/district/$district"
                  params={{ district: districtSlug(name) }}
                  className="rounded-full border bg-card px-3 py-1.5 text-xs transition hover:bg-muted"
                >
                  {name}
                  {count > 0 && <span className="ml-1.5 text-muted-foreground">{count}</span>}
                </Link>
              );
            })}
          </nav>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
