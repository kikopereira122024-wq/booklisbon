import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteFooter, SiteHeader, SiteSearchForm } from "@/components/stays/SiteChrome";

export const Route = createFileRoute("/privacy")({
  head: () => {
    const title = "Privacy Policy | booklisbon";
    const description = "How booklisbon handles your data: forms, affiliate links, cookies and your rights.";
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
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader>
        <SiteSearchForm />
      </SiteHeader>

      <main className="mx-auto max-w-3xl px-4 py-6 md:px-8 md:py-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <Link to="/" className="hover:underline">All stays</Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">Privacy Policy</span>
        </nav>

        <section className="pb-6 pt-4 md:pb-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Legal</p>
          <h1 className="font-display text-3xl leading-tight md:text-5xl">Privacy Policy</h1>
          <p className="mt-3 text-sm text-muted-foreground">Last updated: 20 December 2026</p>
        </section>

        <div className="space-y-8 pb-16 text-sm leading-relaxed text-foreground/90 [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-xl [&_h2]:text-foreground [&_p+p]:mt-2 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5">
          <section>
            <h2>1. Who we are</h2>
            <p>booklisbon is an independent guide to boutique hotels and stays in Lisbon, Portugal. It is an editorial and affiliate website, not a booking company. This policy explains what personal data we handle when you use booklisbon, and why.</p>
          </section>

          <section>
            <h2>2. Newsletter form</h2>
            <p>The newsletter form in the footer only shows a confirmation message on your screen. It does not send or store your email address anywhere at this time. If we add a newsletter service later, we will update this policy before we collect any addresses.</p>
          </section>

          <section>
            <h2>3. Submit a Property form</h2>
            <p>If you use the “Submit a Property” form, the details you enter (such as your name, email, property name and message) are sent to us through Web3Forms, a form delivery service, so we can read and answer your message. We use these details only to handle your submission. Web3Forms processes the data on our behalf and may store it on servers outside your country.</p>
          </section>

          <section>
            <h2>4. Affiliate links and cookies</h2>
            <p>Hotel buttons on booklisbon link to Agoda through the Travelpayouts affiliate network. When you click one of these links, Agoda and Travelpayouts may set cookies or similar identifiers in your browser to track the referral. This lets us earn a commission if you book, at no extra cost to you. These cookies are set by those third parties, not by us. We do not receive your name, payment details or booking data — only anonymous booking totals.</p>
            <p>Agoda and Travelpayouts handle data under their own privacy policies. Please read them if you want details about their cookies and how to opt out.</p>
          </section>

          <section>
            <h2>5. Translation and hosting</h2>
            <p>You can translate pages with your browser or a translation tool. If you do, the page text may be sent to that tool's provider (for example Google Translate) under their own privacy policy. Our hosting provider processes standard technical data such as IP address, browser type and pages visited to deliver the site and keep it secure.</p>
          </section>

          <section>
            <h2>6. What we do not do</h2>
            <ul>
              <li>We do not ask you to create an account.</li>
              <li>We do not take payments on booklisbon.</li>
              <li>We do not sell your personal data.</li>
              <li>We do not use advertising or analytics cookies of our own.</li>
            </ul>
          </section>

          <section>
            <h2>7. Your rights (GDPR)</h2>
            <p>If you are in the European Economic Area or the UK, you have the right to ask what personal data we hold about you, to correct it, to delete it, to restrict or object to its use, and to receive it in a portable format. You also have the right to complain to your local data protection authority. In Portugal, that is the Comissão Nacional de Proteção de Dados (CNPD).</p>
          </section>

          <section>
            <h2>8. Contact</h2>
            <p>To ask about this policy or to exercise your rights, contact us through the “Submit a Property” form in the site header and mark your message “Privacy request”. We answer these requests as soon as we can, and within the time limits set by law.</p>
          </section>

          <section>
            <h2>9. Changes to this policy</h2>
            <p>We may update this policy when the site or its tools change. The date at the top shows when it was last changed.</p>
          </section>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
