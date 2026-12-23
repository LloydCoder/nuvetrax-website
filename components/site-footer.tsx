import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link href="/" aria-label="NUVETRAX home">
            <Image
              src="/brand/nuvetrax-horizontal-reverse.svg"
              alt="NUVETRAX"
              width={190}
              height={42}
            />
          </Link>
          <p>Connecting Businesses. Simplifying Global Trade.</p>
        </div>
        <div className="footer-note">
          <span className="eyebrow">GLOBAL SOURCING · PROCUREMENT · TRADE</span>
          <p>Industrial procurement, infrastructure sourcing, energy systems and international trade facilitation.</p>
          <Link href="/contact" className="footer-link">Start a conversation <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} NUVETRAX LIMITED. All rights reserved.</span>
        <nav aria-label="Legal navigation" className="footer-legal-links"><Link href="/corporate-information">Corporate information</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></nav>
      </div>
    </footer>
  );
}
