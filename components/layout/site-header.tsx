"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { MobileMenu } from "@/components/layout/mobile-menu";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { primaryNav, siteIdentity } from "@/lib/data/site-config";
import { cn } from "@/lib/utils";

function isActivePath(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const wasMenuOpen = useRef(false);

  useEffect(() => {
    let frame = 0;
    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 40);
      });
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (wasMenuOpen.current && !menuOpen) {
      menuTriggerRef.current?.focus();
    }
    wasMenuOpen.current = menuOpen;
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-[background-color,border-color,box-shadow] duration-200",
          scrolled
            ? "border-b border-primary/10 bg-background/85 shadow-soft backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-4 md:h-20">
          <Link
            href="/"
            aria-label={`${siteIdentity.name} — home`}
            className="font-display text-lg tracking-tight text-text transition-colors duration-150 hover:text-primary focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none md:text-xl"
          >
            {siteIdentity.name}
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex lg:gap-8">
            {primaryNav.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-full px-0.5 py-1 text-sm font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
                    active
                      ? "text-primary underline decoration-secondary decoration-2 underline-offset-8"
                      : "text-support hover:text-primary",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button href="/collections" size="sm" className="hidden sm:inline-flex">
              Shop Collections
            </Button>
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className="flex size-11 items-center justify-center rounded-full text-support transition-colors duration-150 hover:bg-support/10 hover:text-primary focus-visible:ring-2 focus-visible:ring-secondary-dark focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none md:hidden"
            >
              <Menu className="size-6" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
