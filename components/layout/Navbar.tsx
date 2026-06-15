"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_LINKS } from "@/lib/constants";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300",
        isScrolled ? "shadow-md" : "shadow-none"
      )}>
      <div className="h-[3px] w-full bg-brand-red" />
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="relative z-50 flex items-center gap-3 flex-shrink-0"
          onClick={closeMenu}>
          <Image
            src="/logo.png"
            alt="Career Tribe logo"
            width={52}
            height={52}
            priority
            className="h-[52px] w-[52px] rounded-full object-contain" />
          <div className="flex flex-col leading-tight">
            <span className="font-heading text-lg font-bold tracking-tight text-foreground sm:text-xl">
              Career Tribe
            </span>
            <span className="text-xs text-muted-foreground italic sm:text-sm">
              Your Journey Starts Here
            </span>
          </div>
        </Link>
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors",
                  "hover:text-brand-gold-dark hover:bg-brand-gold/5"
                )}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className={cn(
            "relative z-50 flex h-10 w-10 items-center justify-center rounded-lg transition-colors lg:hidden",
            "hover:bg-gray-100"
          )}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}>
          {isMenuOpen ? (
            <X className="h-6 w-6 text-foreground" />
          ) : (
            <Menu className="h-6 w-6 text-foreground" />
          )}
        </button>
        <div
          className={cn(
            "fixed inset-0 z-40 flex flex-col bg-white transition-all duration-300 ease-in-out lg:hidden",
            isMenuOpen
              ? "opacity-100 pointer-events-auto translate-x-0"
              : "opacity-0 pointer-events-none translate-x-full"
          )}>
          <div className="h-20" />
          <ul className="flex flex-col items-center gap-2 px-6 pt-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="w-full max-w-xs">
                <Link
                  href={link.href}
                  className={cn(
                    "block w-full rounded-lg px-4 py-3 text-center text-lg font-semibold text-foreground transition-colors",
                    "hover:bg-brand-gold/10 hover:text-brand-gold-dark"
                  )}
                  onClick={closeMenu}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto px-6 pb-8">
            <div className="mx-auto h-[2px] max-w-xs bg-brand-gold/30" />
            <p className="mt-4 text-center text-xs text-muted-foreground">
              © {new Date().getFullYear()} Career Tribe
            </p>
          </div>
        </div>
      </nav>
      <div className="h-px w-full bg-border" />
    </header>
  );
}