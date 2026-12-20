import { createFileRoute, Link, redirect } from "@tanstack/react-router";
import { ArrowUp, MapPin, Search, SlidersHorizontal } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SiteFooter, SiteHeader, SiteSearchForm } from "@/components/stays/SiteChrome";
import { SpecifyPanel } from "@/components/stays/SpecifyPanel";
import { StayCard } from "@/components/stays/StayCard";
import { SubmitPropertyDialog } from "@/components/stays/SubmitPropertyDialog";
import {
  countOptions,
  emptyOptions,
  filterByOptions,
  isSortId,
  searchSlug,
  sortOptions,
  sortStays,
  stays,
  type SortId,
  type StayOptions,
} from "@/data/stays";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const value = search["q"];
    return typeof value === "string" && value.trim() !== "" ? { q: value } : {};
  },
  beforeLoad: ({ search }) => {
    const q = search["q"];
    if (!q) return;
    const slug = searchSlug(q);
    if (slug === "") throw redirect({ to: "/" });
    throw redirect({ to: "/stays/$query", params: { query: slug } });
  },
  head: () => ({
    meta: [
      { title: "booklisbon — Curated Boutique Hotels in Lisbon" },
      { name: "description", content: "Discover curated Lisbon boutique hotels. Search neighborhoods, amenities, and vibes, and compare indicative prices and editorial tiers." },
      { property: "og:title", content: "booklisbon — Curated Boutique Hotels in Lisbon" },
      { property: "og:description", content: "Discover curated Lisbon boutique hotels. Search neighborhoods, amenities, and vibes, and compare indicative prices and editorial tiers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [order, setOrder] = useState<SortId>("standard");
  const [options, setOptions] = useState<StayOptions>(emptyOptions);
  const [panelOpen, setPanelOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  const results = sortStays(filterByOptions(stays, options), order);
  const optionCount = countOptions(options);
  const resultLabel = `${results.length} ${results.length === 1 ? "stay" : "stays"}`;

  useEffect(() => {
    function onScroll() {
      setShowTop(window.scrollY > 400);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function clearAll() {
    setOptions(emptyOptions);
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader
        pinned={panelOpen}
        below={
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            {!panelOpen && (
              <p className="pb-2 text-xs text-muted-foreground md:text-sm">
                Select price range, districts, etc. to find your stay.
              </p>
            )}
            <div className={panelOpen ? "pb-3" : ""}>
              <SpecifyPanel open={panelOpen} options={options} onChange={setOptions} />
            </div>
          </div>
        }
      >
        <SiteSearchForm />
        <div className="order-4 flex w-full flex-wrap items-center gap-2 md:order-none md:w-auto md:flex-nowrap">
          <Button
            type="button"
            aria-expanded={panelOpen}
            aria-controls="specify-panel"
            aria-label={`${panelOpen ? "Close specify" : "Open specify"}, ${optionCount === 0 ? "no options selected" : `${optionCount} ${optionCount === 1 ? "option" : "options"} selected`}`}
            onClick={() => setPanelOpen((open) => !open)}
            className="relative h-auto min-h-9 py-2.5"
          >
            <SlidersHorizontal />
            <span key={panelOpen ? "close" : "specify"}>{panelOpen ? "Close" : "Specify"}</span>
            {optionCount > 0 && (
              <span
                key={optionCount}
                aria-hidden="true"
                className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-background text-xs font-semibold tabular-nums text-primary"
              >
                {optionCount}
              </span>
            )}
          </Button>
          {panelOpen && optionCount > 0 && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-auto min-h-9 border bg-background py-2"
              onClick={clearAll}
            >
              Clear options
            </Button>
          )}
          <p className="text-sm text-muted-foreground" role="status" aria-live="polite"><span key={resultLabel}>{resultLabel}</span></p>
        </div>
        <Link
          to="/privacy"
          className="shrink-0 py-2 text-sm text-muted-foreground underline underline-offset-2 hover:text-foreground"
        >
          Privacy
        </Link>
        <SubmitPropertyDialog />
      </SiteHeader>

      <main className="mx-auto max-w-7xl px-4 md:px-8">
        <section className="pb-6 pt-6 md:pb-8 md:pt-12">
          <p className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase text-primary"><MapPin className="size-3.5" /> The Lisbon Edit · 2026</p>
          <h1 translate="no" className="notranslate font-display text-2xl uppercase leading-tight tracking-[0.14em] md:text-4xl">booklisbon<span className="text-primary">.</span></h1>
          <h2 className="mt-3 max-w-3xl font-display text-xl leading-snug md:text-3xl">Curated stays &amp; boutique rooms in Lisbon</h2>
          <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted-foreground md:mt-4 md:text-base">Handpicked stays across Lisbon's best neighborhoods. A little history, a rooftop view, somewhere to call your own.</p>
        </section>

        <section className="min-w-0 pb-16" aria-label="Stays">
          <div className="mb-5 flex flex-wrap items-center justify-end gap-3 border-b pb-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Sort by</span>
              <Select value={order} onValueChange={(value) => { if (isSortId(value)) setOrder(value); }}>
                <SelectTrigger id="sort-stays" aria-label="Sort stays" className="h-auto min-h-9 w-44 py-2">
                  <SelectValue>
                    <span className="grid">
                      {sortOptions.map((option) => (
                        <span
                          key={option.id}
                          aria-hidden={option.id === order ? undefined : true}
                          className={`col-start-1 row-start-1 truncate ${option.id === order ? "" : "pointer-events-none select-none opacity-0"}`}
                        >
                          {option.label}
                        </span>
                      ))}
                    </span>
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>{sortOptions.map((option) => <SelectItem key={option.id} value={option.id}>{option.label}</SelectItem>)}</SelectContent>
              </Select>
            </div>
          </div>
          {results.length === 0 ? (
            <div className="py-12 text-center">
              <Search className="mx-auto mb-4 size-6 text-muted-foreground" />
              <p className="font-display text-xl">No listings found.</p>
              <p className="mt-2 text-sm text-muted-foreground">No stays match these options. Try a wider price range or fewer amenities.</p>
              <Button variant="link" className="mt-4" onClick={clearAll}>Clear all filters</Button>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((s, i) => <StayCard key={s.id} stay={s} priority={i < 3} />)}
            </div>
          )}
        </section>
      </main>

      <SiteFooter />

      {showTop && (
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-4 right-4 z-40 size-9 rounded-full bg-background/95 shadow-md backdrop-blur"
        >
          <ArrowUp className="size-4" />
        </Button>
      )}
    </div>
  );
}
