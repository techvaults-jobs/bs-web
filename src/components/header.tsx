"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import clsx from "clsx";
import { Logo } from "./logo";
import { divisions, nav } from "@/lib/site";
import { tones } from "./ui";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const dropRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setMenuOpen(false);
    setDropOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropOpen(false);
        setMenuOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setDropOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, []);

  const isActive = (href: string) => !href.includes("#") && pathname === href;

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
        // backdrop-filter would become the containing block for the fixed mobile menu, so skip it while open
        menuOpen
          ? "border-b border-line bg-ivory"
          : scrolled
            ? "border-b border-line bg-ivory/90 backdrop-blur-md"
            : "border-b border-transparent bg-ivory",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory"
      >
        Skip to content
      </a>
      <div className="container-page flex h-20 items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) =>
              item.children ? (
                <li
                  key={item.label}
                  ref={dropRef}
                  className="relative"
                  onMouseEnter={() => setDropOpen(true)}
                  onMouseLeave={() => setDropOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={dropOpen}
                    aria-controls="divisions-menu"
                    onClick={() => setDropOpen((v) => !v)}
                    className={clsx(
                      "inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-[0.9375rem] font-medium transition-colors hover:text-gold-ink",
                      divisions.some((d) => pathname === `/${d.slug}`) ? "text-gold-ink" : "text-ink",
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      aria-hidden
                      className={clsx("size-4 transition-transform duration-300", dropOpen && "rotate-180")}
                    />
                  </button>
                  <div
                    id="divisions-menu"
                    className={clsx(
                      "absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-3 transition-all duration-300 ease-out-soft",
                      dropOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
                    )}
                  >
                    <div className="grid grid-cols-2 gap-2 rounded-2xl border border-line bg-white p-2 shadow-[0_24px_60px_-20px_rgba(24,31,48,0.25)]">
                      {divisions.map((d) => (
                        <Link
                          key={d.slug}
                          href={`/${d.slug}`}
                          className={clsx(
                            "group rounded-xl p-5 transition-colors",
                            d.tone === "soul" ? "hover:bg-soul-soft" : "hover:bg-south-soft",
                          )}
                        >
                          <span className="flex items-center gap-2.5">
                            <span aria-hidden className={clsx("size-2 rounded-full", tones[d.tone].solid)} />
                            <span className={clsx("eyebrow", tones[d.tone].ink)}>Division {d.index}</span>
                          </span>
                          <span className="mt-2 block font-serif text-[1.375rem] leading-tight text-ink">
                            {d.name}
                          </span>
                          <span className="mt-2 block text-sm leading-relaxed text-muted">{d.sector}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={clsx(
                      "inline-flex min-h-11 items-center rounded-full px-4 text-[0.9375rem] font-medium transition-colors hover:text-gold-ink",
                      isActive(item.href) ? "text-gold-ink" : "text-ink",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-[0.9375rem] font-semibold text-ivory transition-colors hover:bg-ink-800 sm:inline-flex"
          >
            Make an enquiry
          </Link>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line text-ink lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="fixed inset-x-0 bottom-0 top-20 overflow-y-auto bg-ivory lg:hidden"
      >
        <nav aria-label="Mobile" className="container-page flex min-h-full flex-col py-8">
          <ul className="divide-y divide-line border-y border-line">
            <li>
              <Link href="/" className="flex min-h-16 items-center justify-between font-serif text-[1.75rem]">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="flex min-h-16 items-center justify-between font-serif text-[1.75rem]">
                About the Group
              </Link>
            </li>
            {divisions.map((d) => (
              <li key={d.slug}>
                <Link href={`/${d.slug}`} className="flex min-h-16 items-center gap-4 py-3">
                  <span aria-hidden className={clsx("size-2.5 shrink-0 rounded-full", tones[d.tone].solid)} />
                  <span className="flex flex-col">
                    <span className="font-serif text-[1.75rem] leading-tight">{d.name}</span>
                    <span className={clsx("text-sm", tones[d.tone].ink)}>{d.sector}</span>
                  </span>
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#approach" className="flex min-h-16 items-center font-serif text-[1.75rem]">
                Our Approach
              </Link>
            </li>
          </ul>
          <div className="mt-auto pt-10">
            <Link
              href="/contact"
              className="flex min-h-14 items-center justify-center gap-2 rounded-full bg-ink text-base font-semibold text-ivory"
            >
              Make an enquiry <ArrowRight className="size-4" aria-hidden />
            </Link>
            <p className="mt-6 text-center text-sm text-muted">Building people. Strengthening businesses.</p>
          </div>
        </nav>
      </div>
    </header>
  );
}
