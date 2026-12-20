import { Link, useNavigate } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { searchSlug } from "@/data/stays";

export function SiteBrand({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/"
      translate="no"
      className={`notranslate shrink-0 font-display uppercase tracking-[0.16em] ${className}`}
      aria-label="booklisbon homepage"
    >
      booklisbon<span className="text-primary">.</span>
    </Link>
  );
}

export function SiteHeader({ children, below, pinned = false }: { children?: ReactNode; below?: ReactNode; pinned?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const hiddenRef = useRef(0);
  const lastYRef = useRef(0);
  const pinnedRef = useRef(pinned);

  // The header moves with the scroll: down hides it pixel by pixel, up shows it again.
  // We move it directly on the element in each frame, so the page does not redraw.
  useEffect(() => {
    pinnedRef.current = pinned;
    lastYRef.current = window.scrollY;
    if (pinned) hiddenRef.current = 0;
    let frame = 0;

    function paint(hidden: number) {
      const el = ref.current;
      if (el) el.style.transform = `translate3d(0, -${hidden.toFixed(2)}px, 0)`;
    }

    function apply() {
      frame = 0;
      const y = window.scrollY;
      const height = ref.current?.offsetHeight ?? 0;
      const delta = y - lastYRef.current;
      lastYRef.current = y;
      let hidden = pinnedRef.current ? 0 : hiddenRef.current + delta;
      hidden = Math.min(Math.max(hidden, 0), height, Math.max(y, 0));
      hiddenRef.current = hidden;
      paint(hidden);
    }

    function onScroll() {
      if (frame === 0) frame = window.requestAnimationFrame(apply);
    }

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, [pinned]);

  return (
    <header
      ref={ref}
      className="sticky top-0 z-30 border-b bg-background will-change-transform [transform:translate3d(0,0,0)]"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3 md:flex-nowrap md:gap-3 md:px-8">
        <SiteBrand className="text-base md:text-lg" />
        {children}
      </div>
      {below}
    </header>
  );
}

/** Search box. It opens /stays/<typed words> when the user sends the search. */
export function SiteSearchForm({ initialQuery = "" }: { initialQuery?: string }) {
  const navigate = useNavigate();
  const [value, setValue] = useState(initialQuery);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const slug = searchSlug(value);
    if (slug === "") {
      void navigate({ to: "/" });
      return;
    }
    void navigate({ to: "/stays/$query", params: { query: slug } });
  }

  return (
    <div className="order-3 w-full md:order-none md:w-auto md:flex-1">
      <form role="search" onSubmit={submit} className="relative block">
        <label className="relative block">
          <span className="sr-only">Search stays</span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            name="q"
            type="search"
            placeholder="Search stays, e.g. pool…"
            className="w-full rounded-md border bg-card py-2.5 pl-3 pr-11 text-sm outline-hidden focus:ring-2 focus:ring-ring"
          />
        </label>
        <Button
          type="submit"
          variant="ghost"
          size="icon"
          aria-label="Search"
          className="absolute right-1 top-1/2 size-8 -translate-y-1/2"
        >
          <Search />
        </Button>
      </form>
    </div>
  );
}

export function SiteFooter() {
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="border-t bg-secondary">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 md:grid-cols-2 md:px-8">
        <div>
          <span translate="no" className="notranslate font-display text-base uppercase tracking-[0.16em]">booklisbon.</span>
          <p className="mt-3 max-w-md text-xs leading-relaxed text-muted-foreground"><Link to="/privacy" className="underline underline-offset-2 hover:text-foreground">Privacy Policy</Link></p>
          <p className="mt-3 max-w-md text-xs leading-relaxed text-muted-foreground">Disclaimer: clicking "Check Availability" redirects you to partner booking sites. Prices are indicative starting rates and are confirmed by the partner at booking. Star ratings are the official hotel classifications from Lisbon Tourism and TripAdvisor (Giata). As an affiliate, booklisbon may earn a commission from bookings made through these links, at no extra cost to you.</p>
        </div>
        <div>
          <h2 className="font-display text-xl">The Lisbon Letter</h2>
          <p className="mt-1 text-sm text-muted-foreground">New stays and neighborhood notes, once a month.</p>
          {subscribed ? <p className="mt-4 text-sm font-medium text-primary">Thanks — you're on the list.</p> : (
            <form className="mt-4 flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); setSubscribed(true); }}>
              <label className="sr-only" htmlFor="nl-email">Email address</label>
              <input id="nl-email" type="email" required placeholder="you@email.com" className="min-w-0 flex-1 rounded-md border bg-card px-3 py-2 text-sm outline-hidden focus:ring-2 focus:ring-ring" />
              <Button type="submit" className="h-auto min-h-9 py-2">Subscribe</Button>
            </form>
          )}
        </div>
      </div>
    </footer>
  );
}
