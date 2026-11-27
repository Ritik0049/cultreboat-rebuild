import Link from "next/link";

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/cultreboat/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/cultre-boat" },
  { label: "Facebook", href: "https://www.facebook.com/CultreBoat/" },
];

// The year is worked out once at build time and cached.
// Each new deploy refreshes it.
async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="bg-navy-deep pb-8 pt-16 text-paper">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div>
            <Link href="/about" className="font-display text-2xl font-semibold">Cultre Boat</Link>
            <p className="mt-4 max-w-xs text-paper/70">Everybody loves a good story, and we love to build them.</p>
          </div>

          <div>
            <h2 className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.14em] text-paper/55">Studio</h2>
            <ul className="grid gap-2">
              <li><Link href="/about" className="hover:underline">About</Link></li>
              <li><Link href="/contact" className="hover:underline">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.14em] text-paper/55">Follow</h2>
            <ul className="grid gap-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:underline">{s.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.14em] text-paper/55">Office</h2>
            <p>Delhi, India</p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-2 border-t border-paper/15 pt-6 text-sm text-paper/55">
          <p>© <CurrentYear /> Cultre Boat</p>
          <p>Brand strategy, design, PR and social</p>
        </div>
      </div>
    </footer>
  );
}