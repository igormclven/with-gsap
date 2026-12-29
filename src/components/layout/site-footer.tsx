import Link from "next/link";
import type { ReactElement } from "react";

import { GithubIcon } from "@/components/ui/brand-icons";
import { BrandLogo } from "@/components/ui/brand-logo";
import { FOOTER_NAV, FOOTER_RESOURCES } from "@/content/site";
import { GITHUB_REPO_URL, GSAP_LICENSE_URL, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export function SiteFooter(): ReactElement {
  return (
    <footer className="border-t border-line bg-surface/60">
      <div className="container-page py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)_minmax(0,1fr)]">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex rounded-xl focus-visible:outline-offset-4">
              <BrandLogo />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted">{SITE_DESCRIPTION}</p>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm mt-5"
            >
              <GithubIcon className="h-4 w-4" />
              Ver repositorio
            </a>
          </div>

          <div>
            <h2 className="footer-heading">Explorar</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Recursos</h2>
            <ul className="mt-4 flex flex-col gap-2.5">
              {FOOTER_RESOURCES.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs leading-relaxed text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {SITE_NAME}. Ejemplo educativo sin cookies ni analítica.</p>
          <p>
            GSAP es una marca de Webflow; uso bajo su{" "}
            <a
              href={GSAP_LICENSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-line-strong underline-offset-4 hover:text-primary"
            >
              licencia estándar
            </a>
            . Fuentes OFL autohospedadas.
          </p>
        </div>
      </div>
    </footer>
  );
}
