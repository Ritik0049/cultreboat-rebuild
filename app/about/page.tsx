import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const description =
  "Cultre Boat is a Delhi creative studio with 10+ years and 50+ brands across brand strategy, design, PR and social.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About Cultre Boat", description, url: "/about" },
};

const stats = [
  { value: "10+", label: "Years building brands" },
  { value: "50+", label: "Brands served" },
  { value: "3", label: "Disciplines: design, PR, social" },
];

const roles = ["Marketers", "Copywriters", "Thinkers", "Social media natives", "Visual designers"];

// TODO: replace each alt with what the photo actually shows
const photos = [
  { src: "/images/bts-1.jpg", alt: "DESCRIBE PHOTO 1", caption: "On set" },
  { src: "/images/bts-2.jpg", alt: "DESCRIBE PHOTO 2", caption: "Shoot day" },
  { src: "/images/bts-3.jpg", alt: "DESCRIBE PHOTO 3", caption: "Behind the camera" },
];

const services = [
  {
    tag: "Design",
    title: "Brands people remember",
    text: "Brand identity, tone of voice, positioning, visual vocabulary, and print and digital design.",
    href: "https://www.cultreboat.com/design",
  },
  {
    tag: "PR",
    title: "Stories that get placed",
    text: "Celebrity sourcing, media and stylist relationships, influencer collaborations, and press coverage.",
    href: "https://www.cultreboat.com/PR",
  },
  {
    tag: "Social",
    title: "Brands built on social",
    text: "Content and community across fashion, beauty, food, lifestyle and home brands.",
    href: "https://www.cultreboat.com/social-scroll",
  },
];

const steps = [
  { title: "Decode the brand", text: "Positioning and strategy: who you are, who you're for, and why it matters." },
  { title: "Shape the identity", text: "A visual identity and tone of voice that make the brand recognisable." },
  { title: "Create across media", text: "Print and digital design, campaigns and collateral." },
  { title: "Amplify and grow", text: "Content, influencer collaborations and ongoing consultancy." },
];

// Client names from their Social page
const clientsRow1 = [
  "Gur Organics", "Koe Beauty", "Devans Coffee", "The Belgian Fries Co", "Fashionably Pernia",
  "Kalista Studio", "Masala Synergy", "Gaon Restaurants", "Dayal Opticals", "Poppy Paro",
  "Shaadi Ka Ladoo", "Vasansi Jaipur", "Zevar by Geeta",
];
const clientsRow2 = [
  "Pernia's Pop-Up Shop", "Amayra by Bagrecha Gems", "Waby Saby", "Love to Bag", "Sewtable Clothing",
  "The Monk", "Oddcat", "Okami", "Healix", "Dhartii", "Buta", "Liz Paul", "Supria Munjal",
];

// One scrolling row. The list is rendered twice for a seamless loop;
// the copy is aria-hidden so screen readers hear each name once.
function ClientRow({ names, reverse = false }: { names: string[]; reverse?: boolean }) {
  const item = "flex items-center gap-10 whitespace-nowrap px-5 font-display text-2xl md:text-3xl after:text-sm after:text-accent after:content-['✦']";
  return (
    <div className="overflow-hidden py-2">
      <div
        className={`flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-auto ${
          reverse ? "text-navy [animation-direction:reverse] [animation-duration:70s]" : ""
        }`}
      >
        <ul className="flex motion-reduce:flex-wrap">
          {names.map((n) => <li key={n} className={item}>{n}</li>)}
        </ul>
        <ul className="flex motion-reduce:hidden" aria-hidden="true">
          {names.map((n) => <li key={n} className={item}>{n}</li>)}
        </ul>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <main id="main">
      {/* ---------- Hero ---------- */}
      <section className="wrap pb-16 pt-14 md:pt-24">
        <span className="eyebrow">Who we are</span>
        <h1 className="max-w-[14ch] text-5xl md:text-7xl">
          Everybody loves a good story. <em className="text-navy">We build them.</em>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted md:text-xl">
          Cultre Boat is a creative studio in Delhi. We work on brand strategy, design, PR and
          social, and we stay close to every brand we take on.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-primary">
            Start a project <span aria-hidden="true">→</span>
          </Link>
          <a href="#how-we-work" className="btn btn-outline">How we work</a>
        </div>

        {/* dl = description list: the right element for label + value pairs */}
        <dl className="mt-16 grid border-t border-ink/15 sm:grid-cols-3 sm:border-b">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse border-b border-ink/15 py-6 sm:border-b-0 sm:py-8 ${
                i > 0 ? "sm:border-l sm:pl-6" : ""
              }`}
            >
              <dt className="font-semibold text-muted">{s.label}</dt>
              <dd className="font-display text-5xl text-navy md:text-6xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ---------- Studio + people ---------- */}
      <section className="bg-paper-2 py-16 md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="eyebrow">Our studio</span>
            <h2 className="text-4xl md:text-5xl">Strategy first, then craft</h2>
            <p className="mt-6 text-lg">
              We start by understanding what makes a brand worth talking about, then build the
              identity, content and coverage that gets people talking. Every client gets the
              team, not a hand-off.
            </p>
          </div>
          <div>
            <span className="eyebrow">Our people</span>
            <h2 className="text-4xl md:text-5xl">Different crafts, one job</h2>
            <p className="mt-6 text-lg">
              We are communicators first. The team brings together:
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {roles.map((r) => (
                <li key={r} className="rounded-full border border-ink/15 bg-white/60 px-4 py-2 font-semibold">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Behind the scenes ---------- */}
      <section className="wrap py-16 md:py-24">
        <span className="eyebrow">Behind the scenes</span>
        <h2 className="text-4xl md:text-5xl">Where the work happens</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          {photos.map((p, i) => (
            <figure
              key={p.src}
              className={i === 0 ? "sm:col-span-2 lg:col-span-1" : i === 1 ? "lg:mt-16" : ""}
            >
              <div
                className={`relative overflow-hidden rounded-2xl bg-paper-2 ${
                  i === 0 ? "aspect-video lg:aspect-[4/5]" : "aspect-[4/5]"
                }`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <figcaption className="mt-2 text-sm text-muted">{p.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

            {/* ---------- What we do ---------- */}
      <section className="bg-navy-deep py-16 text-paper md:py-24">
        <div className="wrap">
          <span className="eyebrow text-[#f0a47f]">What we do</span>
          <h2 className="max-w-2xl text-4xl md:text-5xl">Three crafts under one roof</h2>
          <ul className="mt-10 grid gap-4 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.tag}>
                <a
                  href={s.href}
                  className="flex h-full flex-col rounded-2xl border border-paper/20 p-8 transition-colors hover:border-paper/50 hover:bg-paper/5"
                >
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#f0a47f]">{s.tag}</span>
                  <h3 className="mb-3 mt-3 text-3xl">{s.title}</h3>
                  <p className="flex-1 text-paper/75">{s.text}</p>
                  <span className="mt-6 font-bold">
                    See {s.tag} work <span aria-hidden="true">↗</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- How we work ---------- */}
      <section id="how-we-work" className="wrap scroll-mt-24 py-16 md:py-24">
        <span className="eyebrow">How we work</span>
        <h2 className="max-w-2xl text-4xl md:text-5xl">Four steps from first call to growth</h2>
        <ol className="mt-10 grid lg:grid-cols-4 lg:gap-8">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-[3.5rem_1fr] gap-4 border-t border-ink/15 py-7 lg:grid-cols-1 lg:border-t-2 lg:border-ink"
            >
              {/* aria-hidden: the <ol> already tells screen readers the number */}
              <span aria-hidden="true" className="font-display text-2xl text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="mb-2 text-2xl">{step.title}</h3>
                <p className="text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Clients ---------- */}
      <section className="bg-paper-2 py-16 md:py-24">
        <div className="wrap mb-8">
          <span className="eyebrow">Brands we&apos;ve worked with</span>
          <h2 className="max-w-2xl text-4xl md:text-5xl">50+ brands, from fashion to food</h2>
        </div>
        <ClientRow names={clientsRow1} />
        <ClientRow names={clientsRow2} reverse />
        <p className="wrap mt-8">
          <a href="https://www.cultreboat.com/social-scroll" className="font-bold underline underline-offset-4">
            See the full client list <span aria-hidden="true">↗</span>
          </a>
        </p>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="wrap py-16 md:py-24">
        <div className="grid items-center gap-6 rounded-3xl bg-accent p-10 text-white md:p-16 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-4xl md:text-5xl">Got a story worth telling?</h2>
            <p className="mt-3 text-lg text-white/90">Tell us about your brand and we&apos;ll show you how we&apos;d tell it.</p>
          </div>
          <Link href="/contact" className="btn bg-paper text-navy-deep hover:bg-white">
            Start a project <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}