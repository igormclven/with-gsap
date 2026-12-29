"use client";

import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactElement } from "react";

import { ThemeToggle } from "@/components/layout/theme-toggle";
import { GithubIcon } from "@/components/ui/brand-icons";
import { BrandLogo } from "@/components/ui/brand-logo";
import { HEADER_GITHUB_LABEL, NAV_ITEMS } from "@/content/site";
import { GITHUB_REPO_URL } from "@/lib/site";

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader(): ReactElement {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (menuOpen) {
      if (!dialog.open) {
        if (typeof dialog.showModal === "function") {
          dialog.showModal();
        } else {
          dialog.setAttribute("open", "");
        }
      }
      document.body.style.overflow = "hidden";
    } else {
      if (dialog.open) {
        if (typeof dialog.close === "function") {
          dialog.close();
        } else {
          dialog.removeAttribute("open");
        }
      }
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-xl">
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4">
        <Link
          href="/"
          className="rounded-xl focus-visible:outline-offset-4"
          onClick={() => setMenuOpen(false)}
        >
          <BrandLogo />
        </Link>

        <nav aria-label="Navegación principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="nav-link"
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={HEADER_GITHUB_LABEL}
            className="icon-button hidden sm:inline-flex"
          >
            <GithubIcon className="h-[1.15rem] w-[1.15rem]" />
          </a>
          <ThemeToggle />
          <button
            type="button"
            className="icon-button lg:hidden"
            aria-label="Abrir menú"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(true)}
          >
            <Bars3Icon aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        id="mobile-navigation"
        className="mobile-drawer"
        aria-label="Menú de navegación"
        onClose={() => setMenuOpen(false)}
      >
        <div className="flex items-center justify-between gap-3">
          <BrandLogo compact />
          <button
            type="button"
            className="icon-button"
            aria-label="Cerrar menú"
            onClick={() => setMenuOpen(false)}
          >
            <XMarkIcon aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Navegación móvil" className="mt-8">
          <ul className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between rounded-xl border border-transparent px-3 py-3 font-display text-lg font-semibold text-ink hover:border-line hover:bg-surface-2"
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                    <span className="font-mono text-[0.65rem] text-muted">{item.href}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto border-t border-line pt-5">
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary w-full"
            onClick={() => setMenuOpen(false)}
          >
            <GithubIcon className="h-4 w-4" />
            Repositorio en GitHub
          </a>
          <p className="mt-3 text-center font-mono text-[0.65rem] text-muted">
            GSAP 3.15 · Next.js 16 · React 19
          </p>
        </div>
      </dialog>
    </header>
  );
}
