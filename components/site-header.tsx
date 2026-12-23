import Image from "next/image";
import Link from "next/link";
import { primaryNavigation } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" href="/" aria-label="NUVETRAX home">
          <Image
            src="/brand/nuvetrax-horizontal-fullcolour.svg"
            alt="NUVETRAX"
            width={208}
            height={46}
            priority
          />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {primaryNavigation.map((item) => (
            <Link key={item.href} href={item.href}>{item.label}</Link>
          ))}
        </nav>
        <details className="mobile-nav">
          <summary aria-label="Open navigation menu">Menu <span aria-hidden="true">＋</span></summary>
          <nav aria-label="Mobile navigation">
            {primaryNavigation.map((item) => (
              <Link key={item.href} href={item.href}>{item.label}</Link>
            ))}
            <Link href="/contact">Discuss a project ↗</Link>
          </nav>
        </details>
        <Link className="button button-small header-cta" href="/contact">
          Discuss a project <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
