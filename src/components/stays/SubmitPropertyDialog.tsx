import { useState, type FormEvent } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { WEB3FORMS_ACCESS_KEY } from "@/config";

type Status = "idle" | "sending" | "sent" | "error";

export function SubmitPropertyDialog() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!WEB3FORMS_ACCESS_KEY) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "New property submission from booklisbon",
          from_name: "booklisbon website",
          name: data.get("name"),
          email: data.get("email"),
          property: data.get("property"),
          message: data.get("message"),
          botcheck: data.get("botcheck") ? "checked" : "",
        }),
      });
      const json = await res.json().catch(() => null);
      if (res.ok && json?.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) setStatus("idle"); }}>
      <DialogTrigger asChild>
        <Button type="button" size="sm" className="shrink-0"><Plus /><span className="md:hidden">List a stay</span><span className="hidden md:inline">Submit a Property</span></Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90svh] max-w-md overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">Submit a Property</DialogTitle>
          <DialogDescription>Run a boutique stay in Lisbon? Tell us about it and our editors will be in touch.</DialogDescription>
        </DialogHeader>
        {status === "sent" ? (
          <p className="rounded-lg bg-secondary p-4 text-sm">Thank you — we've received your submission and will reply within a few days.</p>
        ) : (
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-1.5"><Label htmlFor="sp-name">Your name</Label><Input id="sp-name" name="name" required /></div>
            <div className="space-y-1.5"><Label htmlFor="sp-email">Email</Label><Input id="sp-email" name="email" type="email" required /></div>
            <div className="space-y-1.5"><Label htmlFor="sp-property">Property name & neighborhood</Label><Input id="sp-property" name="property" required /></div>
            <div className="space-y-1.5"><Label htmlFor="sp-msg">What makes it special?</Label><Textarea id="sp-msg" name="message" rows={3} /></div>
            <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} autoComplete="off" aria-hidden="true" />
            {status === "error" && (
              <p className="rounded-lg bg-destructive/10 p-3 text-sm text-destructive">Sorry, the form could not be sent. Please try again in a moment.</p>
            )}
            <button type="submit" disabled={status === "sending"} className="w-full rounded-full bg-primary py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60">
              <span key={status === "sending" ? "sending" : "idle"}>{status === "sending" ? "Sending…" : "Send submission"}</span>
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
