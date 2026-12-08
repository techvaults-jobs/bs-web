"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Menu } from "lucide-react";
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
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu on navigation
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setMenuOpen(false);
  }

  // Solid background once scrolled; hide on scroll down, reveal on scroll up
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      setHidden(y > 160 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) lenis?.stop();
    else lenis?.start();
  }, [menuOpen, lenis]);

  const isActive = (href: string) => !href.includes("#") && pathname === href;
  const linkClass = (active: boolean) =>
    cn(
      "relative inline-flex h-11 items-center rounded-full px-4 text-[0.9375rem] font-medium transition-colors hover:text-gold-ink",
      "after:absolute after:inset-x-4 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-500 after:ease-out-soft hover:after:scale-x-100",
      active ? "text-gold-ink after:scale-x-100" : "text-ink",
    );

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[transform,background-color,border-color] duration-500 ease-out-soft",
        scrolled ? "border-line bg-ivory/85 backdrop-blur-md" : "border-transparent bg-ivory",
        hidden && !menuOpen && "-translate-y-full",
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

        <NavigationMenu className="hidden lg:flex" aria-label="Main">
          <NavigationMenuList>
            {nav.map((item) =>
              item.children ? (
                <NavigationMenuItem key={item.label}>
                  <NavigationMenuTrigger data-active={divisions.some((d) => pathname === `/${d.slug}`) || undefined}>
                    {item.label}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid w-[36rem] grid-cols-2 gap-1.5 p-2">
                      {divisions.map((d) => (
                        <li key={d.slug}>
                          <NavigationMenuLink asChild>
                            <Link href={`/${d.slug}`} className="group/item">
                              <span className="flex items-center gap-2.5">
                                <span aria-hidden className={cn("size-2 rounded-full", tones[d.tone].solid)} />
                                <span className={cn("eyebrow", tones[d.tone].ink)}>Division {d.index}</span>
                              </span>
                              <span className="mt-2 flex items-center justify-between font-serif text-[1.375rem] leading-tight text-ink">
                                {d.name}
                                <ArrowUpRight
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
                      className={cn(linkClass(isActive(item.href)), "flex-row p-0 px-4 hover:bg-transparent focus:bg-transparent")}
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
          <Button asChild size="sm" className="hidden h-11 px-5 sm:inline-flex">
            <Link href="/contact">
              Make an enquiry
              <ArrowRight aria-hidden data-icon="arrow" />
            </Link>
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="size-5" aria-hidden />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="overflow-y-auto">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Site navigation</SheetDescription>
              <nav aria-label="Mobile" className="flex min-h-full flex-col px-6 pb-8 pt-24">
                <ul className="divide-y divide-line border-y border-line">
                  {[
                    { href: "/", label: "Home" },
                    { href: "/about", label: "About the Group" },
                  ]
                    .concat(divisions.map((d) => ({ href: `/${d.slug}`, label: d.name })))
                    .concat([
                      { href: "/#approach", label: "Our Approach" },
                      { href: "/contact", label: "Contact" },
                    ])
                    .map((l, i) => {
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
                            <ArrowUpRight
                              aria-hidden
                              className="size-5 text-ink/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                            />
                          </Link>
                          </SheetClose>
                        </li>
                      );
                    })}
                </ul>
                <div className="mt-auto pt-10">
                  <SheetClose asChild>
                    <Button asChild size="lg" className="w-full">
                      <Link href="/contact">
                        Make an enquiry
                        <ArrowRight aria-hidden data-icon="arrow" />
                      </Link>
                    </Button>
                  </SheetClose>
                  <p className="mt-6 text-center text-sm text-muted">Building people. Strengthening businesses.</p>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
