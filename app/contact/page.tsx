import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { socials } from "@/lib/site";

const description = "Tell Cultre Boat about your project and find out how we can help your brand grow.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Cultre Boat", description, url: "/contact" },
};

const nextSteps = [
  { title: "We read your brief", text: "A real person on the team reads every message." },
  { title: "We set up a short call", text: "To understand your brand, goals and timelines." },
  { title: "You get a plan", text: "A clear scope, approach and quote to say yes or no to." },
];

export default function ContactPage() {
  return (
    <main id="main">
      <section className="wrap pb-10 pt-14 md:pt-20">
        <span className="eyebrow">Contact</span>
        <h1 className="max-w-[16ch] text-5xl md:text-7xl">Tell us about your project</h1>
        <p className="mt-6 max-w-xl text-lg text-muted md:text-xl">
          Share what you&apos;re building and we&apos;ll show you how we can help your business grow.
        </p>
      </section>

      <div className="wrap grid gap-12 pb-20 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div className="rounded-3xl bg-white p-6 shadow-[0_20px_50px_-30px_rgba(27,48,68,0.35)] md:p-10">
          <ContactForm />
        </div>

        <aside aria-label="Other ways to reach us" className="space-y-10">
          <div>
            <h2 className="mb-5 text-2xl">What happens next</h2>
            <ol className="space-y-4">
              {nextSteps.map((s, i) => (
                <li key={s.title} className="grid grid-cols-[2.25rem_1fr] gap-3">
                  <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-navy font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <strong className="block">{s.title}</strong>
                    <span className="text-muted">{s.text}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="border-t border-ink/15 pt-10">
            <h2 className="mb-3 text-2xl">Our office</h2>
            <p className="text-lg font-semibold">Delhi, India</p>
          </div>

          <div className="border-t border-ink/15 pt-10">
            <h2 className="mb-4 text-2xl">Prefer to DM?</h2>
            <ul className="grid gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center justify-between rounded-xl border border-ink/15 px-4 py-2 font-semibold transition-colors hover:border-navy hover:bg-white"
                  >
                    {s.label} <span className="font-medium text-muted">{s.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}