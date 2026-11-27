import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Cultre Boat is a Delhi creative studio with 10+ years and 50+ brands across brand strategy, design, PR and social.",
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

      {/* Step 3B: services, how we work, clients, CTA */}
    </main>
  );
}