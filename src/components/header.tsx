"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { RiArrowRightUpLine, RiCalendarLine, RiMailLine, RiMapPin2Line, RiMenu3Line } from "@remixicon/react";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/utils";
import { Logo } from "./logo";
import { tones } from "./kit";
import { divisions, nav } from "@/lib/site";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";

/**
 * Template header: navy top bar + transparent navigation over the dark hero.
 * After scrolling, a solid white bar slides in (as in the Lycka layout).
 */
export function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [solid, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 140);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) lenis?.stop();
    else lenis?.start();
  }, [menuOpen, lenis]);

  const isActive = (href: string) => !href.includes("#") && pathname === href;

  const bar = (fixed: boolean) => (
    <div className="container-page flex h-[4.5rem] items-center justify-between gap-6 lg:h-24">
      <Logo dark={!fixed} />

      <NavigationMenu className="hidden lg:flex" aria-label="Main">
        <NavigationMenuList className="gap-1">
          {nav.map((item) =>
            item.children ? (
              <NavigationMenuItem key={item.label}>
                <NavigationMenuTrigger
                  data-active={divisions.some((d) => pathname === `/${d.slug}`) || undefined}
                  className={cn(fixed ? "text-ink" : "text-white hover:text-gold-light data-[state=open]:text-gold-light")}
                >
                  {item.label}
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[36rem] grid-cols-2 gap-1.5 p-2">
                    {divisions.map((d) => (
                      <li key={d.slug}>
                        <NavigationMenuLink asChild>
                          <Link href={`/${d.slug}`} className="group/item">
                            <span className={cn("eyebrow text-[0.75rem]!", tones[d.tone].ink)}>Division {d.index}</span>
                            <span className="mt-2 flex items-center justify-between font-serif text-[1.375rem] leading-tight text-ink">
                              {d.name}
                              <RiArrowRightUpLine
                                aria-hidden
                                className="size-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                              />
                            </span>
                            <span className="text-sm leading-relaxed text-muted">{d.sector}</span>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            ) : (
              <NavigationMenuItem key={item.label}>
                <NavigationMenuLink asChild active={isActive(item.href)}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "relative inline-flex h-11 flex-row items-center px-4 text-[0.875rem] transition-colors hover:bg-transparent focus:bg-transparent",
                      "after:absolute after:inset-x-4 after:bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:transition-transform after:duration-500 after:ease-out-soft hover:after:scale-x-100",
                      fixed ? "text-ink after:bg-ink hover:text-ink" : "text-white after:bg-white hover:text-white",
                      isActive(item.href) && "after:scale-x-100",
                    )}
                  >
                    {item.label}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ),
          )}
        </NavigationMenuList>
      </NavigationMenu>

      <div className="flex items-center gap-2">
        <Button asChild variant="gold" className="hidden h-[3.3rem] px-7 sm:inline-flex">
          <Link href="/#quick-booking">
            <RiCalendarLine aria-hidden className="size-[1.125rem]" />
            <span aria-hidden className="h-4 w-px bg-ink/30" />
            Book a Session
          </Link>
        </Button>

        <Button
          variant={fixed ? "outline" : "ghost"}
          size="icon"
          className={cn("lg:hidden", fixed && "border-ink/20")}
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <RiMenu3Line className="size-5" aria-hidden />
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      {/* Over-hero header (scrolls with the page) */}
      <header className="absolute inset-x-0 top-0 z-50" inert={solid}>
        <div className="hidden bg-ink-950 text-[0.8125rem] text-white md:block">
          <div className="container-page flex h-9 items-center justify-between gap-6">
            <ul className="flex items-center gap-6">
              <li className="flex items-center gap-2">
                <RiMapPin2Line aria-hidden className="size-4 text-gold" />
                Serving clients across Nigeria &amp; internationally
              </li>
              <li>
                <Link href="/contact" className="flex items-center gap-2 hover:text-gold-light">
                  <RiMailLine aria-hidden className="size-4 text-gold" />
                  Send us an enquiry
                </Link>
              </li>
            </ul>
            <ul className="flex items-center gap-5">
              {divisions.map((d) => (
                <li key={d.slug}>
                  <Link href={`/${d.slug}`} className="hover:text-gold-light">
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-b border-white/15">{bar(false)}</div>
      </header>

      {/* Solid header that slides in after scrolling */}
      <div
        aria-hidden={!solid}
        inert={!solid}
        className={cn(
          "fixed inset-x-0 top-0 z-50 bg-white shadow-[0_10px_30px_-18px_rgba(24,31,48,0.35)] transition-transform duration-500 ease-out-soft [&>div]:h-[4.5rem] lg:[&>div]:h-[4.25rem]",
          solid || menuOpen ? "translate-y-0" : "-translate-y-full",
        )}
      >
        {bar(true)}
      </div>

    <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
      <SheetContent side="right" className="overflow-y-auto">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <SheetDescription className="sr-only">Site navigation</SheetDescription>
        <nav aria-label="Mobile" className="flex min-h-full flex-col px-6 pb-8 pt-24">
          <ul className="divide-y divide-line border-y border-line">
            {[
              { href: "/", label: "Home" },
              { href: "/about", label: "About the Group" },
              ...divisions.map((d) => ({ href: `/${d.slug}`, label: d.name })),
              { href: "/#approach", label: "Our Approach" },
              { href: "/contact", label: "Contact" },
            ].map((l, i) => {
              const d = divisions.find((x) => `/${x.slug}` === l.href);
              return (
                <li
                  key={l.href}
                  className="animate-in fade-in-0 slide-in-from-right-8 fill-mode-both duration-700 ease-out-soft"
                  style={{ animationDelay: `${120 + i * 60}ms` }}
                >
                  <SheetClose asChild>
                    <Link href={l.href} className="group flex min-h-16 items-center justify-between gap-4 py-3">
                      <span className="flex flex-col">
                        <span className="font-serif text-[1.75rem] leading-tight">{l.label}</span>
                        {d && <span className={cn("text-sm", tones[d.tone].ink)}>{d.sector}</span>}
                      </span>
                      <RiArrowRightUpLine aria-hidden className="size-5 text-ink/40 group-hover:text-ink" />
                    </Link>
                  </SheetClose>
                </li>
              );
            })}
          </ul>
          <div className="mt-auto pt-10">
            <SheetClose asChild>
              <Button asChild variant="gold" size="lg" className="w-full">
                <Link href="/#quick-booking">
                  <RiCalendarLine aria-hidden />
                  Book a Session
                </Link>
              </Button>
            </SheetClose>
            <p className="mt-6 text-center text-sm text-muted">Building people. Strengthening businesses.</p>
          </div>
        </nav>
      </SheetContent>
    </Sheet>
    </>
  );
}
