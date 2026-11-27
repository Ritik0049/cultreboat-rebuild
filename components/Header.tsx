"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type NavItem = { label: string; href: string };

// Design, PR and Social stay on the live site; we only rebuilt About and Contact
const workLinks: NavItem[] = [
  { label: "Design", href: "https://www.cultreboat.com/design" },
  { label: "PR", href: "https://www.cultreboat.com/PR" },
  { label: "Social", href: "https://www.cultreboat.com/social-scroll" },
];
const studioLinks: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function NavLink({ item, pathname, className, onClick }: {
  item: NavItem;
  pathname: string;
  className: string;
  onClick?: () => void;
}) {
  if (item.href.startsWith("http")) {
    return (
      <a href={item.href} className={className} onClick={onClick}>
        {item.label} <span aria-hidden="true" className="text-[0.7em] text-muted">↗</span>
      </a>
    );
  }
  return (
    <Link
      href={item.href}
      aria-current={pathname === item.href ? "page" : undefined}
      className={className}
      onClick={onClick}
    >
      {item.label}
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);

  // While the menu is open: stop the page scrolling behind it, and let Esc close it
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const desktopLink =
    "py-1 text-[0.95rem] font-semibold border-b-2 border-transparent hover:border-accent aria-[current=page]:border-accent";
  const mobileLink = "block py-2 font-display text-3xl aria-[current=page]:text-accent";

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-ink/10 bg-paper/90 backdrop-blur">
        <div className="wrap flex h-[72px] items-center justify-between">
          <Link href="/about" className="font-display text-2xl font-semibold text-navy" onClick={close}>
            Cultre Boat
          </Link>

          {/* Desktop */}
          <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
            <ul className="flex gap-6">
              {workLinks.map((item) => (
                <li key={item.href}><NavLink item={item} pathname={pathname} className={desktopLink} /></li>
              ))}
            </ul>
            <ul className="flex gap-6 border-l border-ink/15 pl-10">
              {studioLinks.map((item) => (
                <li key={item.href}><NavLink item={item} pathname={pathname} className={desktopLink} /></li>
              ))}
            </ul>
            <Link href="/contact" className="btn btn-primary min-h-10 px-5 py-2">Start a project</Link>
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            className="min-h-11 rounded-full border border-ink/15 px-4 font-bold lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {/* Mobile menu sits OUTSIDE the header on purpose (see note below) */}
      {open && (
        <nav id="mobile-menu" aria-label="Main" className="fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto bg-paper px-5 py-8 lg:hidden">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-muted">Our work</p>
          <ul>
            {workLinks.map((item) => (
              <li key={item.href}><NavLink item={item} pathname={pathname} className={mobileLink} onClick={close} /></li>
            ))}
          </ul>
          <p className="mb-2 mt-8 text-xs font-bold uppercase tracking-[0.14em] text-muted">Studio</p>
          <ul>
            {studioLinks.map((item) => (
              <li key={item.href}><NavLink item={item} pathname={pathname} className={mobileLink} onClick={close} /></li>
            ))}
          </ul>
          <Link href="/contact" className="btn btn-primary mt-10 w-full" onClick={close}>Start a project</Link>
        </nav>
      )}
    </>
  );
}