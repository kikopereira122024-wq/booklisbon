import { createFileRoute, Link } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { SiteFooter, SiteHeader, SiteSearchForm } from "@/components/stays/SiteChrome";
import { StayCard } from "@/components/stays/StayCard";
import { districtSlug, filterStays, lisbonDistricts, queryFromSlug, stays } from "@/data/stays";

export const Route = createFileRoute("/stays/$query")({
  loader: ({ params }) => {
    const query = queryFromSlug(params.query);
    return { query, results: filterStays(stays, "all", query) };
  },
  head: ({ loaderData }) => {
    const query = loaderData?.query ?? "";
    const title = `“${query}” stays in Lisbon | booklisbon`;
    const description = `Boutique hotels and stays in Lisbon that match “${query}”. Compare official stars, amenities and indicative prices.`;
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
  component: SearchPage,
});

function SearchPage() {
  const { query, results } = Route.useLoaderData();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader>
        <SiteSearchForm key={query} initialQuery={query} />
      </SiteHeader>

      <main className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <Link to="/" className="hover:underline">All stays</Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">Search</span>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">{query}</span>
        </nav>

        <section className="pb-6 pt-4 md:pb-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Search results</p>
          <h1 className="font-display text-3xl leading-tight md:text-5xl">Stays matching “{query}”</h1>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground md:text-base">
            {results.length === 0
              ? `No stay matches “${query}”. Try a feature such as pool, spa, rooftop or breakfast, or a district name.`
              : `${results.length} ${results.length === 1 ? "stay matches" : "stays match"} “${query}”.`}
          </p>
        </section>

        <section className="min-w-0 pb-12" aria-label={`Search results for ${query}`}>
          {results.length === 0 ? (
            <div className="rounded-lg border bg-card p-8 text-center">
              <Search className="mx-auto mb-4 size-6 text-muted-foreground" />
              <p className="font-display text-xl">No stays found.</p>
              <p className="mt-2 text-sm text-muted-foreground">Try one word, like pool, spa or Alfama.</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {["pool", "spa", "rooftop", "breakfast"].map((word) => (
                  <Link
                    key={word}
                    to="/stays/$query"
                    params={{ query: word }}
                    className="rounded-full border bg-background px-3 py-1.5 text-xs transition hover:bg-muted"
                  >
                    {word}
                  </Link>
                ))}
              </div>
              <Link to="/" className="mt-4 inline-block text-sm font-medium text-primary underline underline-offset-2">See all stays</Link>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((s, i) => <StayCard key={s.id} stay={s} priority={i < 3} />)}
            </div>
          )}
        </section>

        <section className="border-t pb-16 pt-8" aria-label="Browse by district">
          <h2 className="font-display text-2xl">Browse by district</h2>
          <nav aria-label="Lisbon districts" className="mt-4 flex flex-wrap gap-2">
            {lisbonDistricts.map((district) => (
              <Link
                key={district}
                to="/district/$district"
                params={{ district: districtSlug(district) }}
                className="rounded-full border bg-card px-3 py-1.5 text-xs transition hover:bg-muted"
              >
                {district}
              </Link>
            ))}
          </nav>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
