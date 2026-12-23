import Image from "next/image";
import Link from "next/link";
import { divisions, engagementSteps } from "@/lib/site";

const capabilities = [
  "Supplier discovery",
  "RFQ management",
  "Quotation analysis",
  "Procurement coordination",
  "Supply-chain support",
  "Trade intelligence"
];

export default function HomePage() {
  return (
    <main id="main-content">
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-line" /> GLOBAL SOURCING · PROCUREMENT · TRADE</span>
            <h1>Connecting global supply to <em>business demand.</em></h1>
            <p className="hero-lede">
              Industrial procurement, infrastructure sourcing, energy systems and international trade facilitation — coordinated through one business partner.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/contact">Discuss a project <span aria-hidden="true">↗</span></Link>
              <Link className="text-link" href="/divisions">Explore our divisions <span aria-hidden="true">→</span></Link>
            </div>
            <div className="hero-footnote">
              <span className="status-dot" />
              A focused partner for complex sourcing requirements.
            </div>
          </div>
          <div className="hero-visual" aria-label="Industrial engineering and global supply-chain imagery">
            <Image
              src="/images/industrial-supply-placeholder.svg"
              alt="Abstract illustration of industrial structures and connected global supply routes"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 48vw"
              className="hero-image"
            />
            <div className="visual-caption"><span>01 / 04</span><span>SUPPLY. CONNECTED.</span></div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Operating focus">
        <div className="container trust-strip-inner">
          <span>INDUSTRIAL</span><i /> <span>INFRASTRUCTURE</span><i /> <span>ENERGY</span><i /> <span>GLOBAL TRADE</span>
        </div>
      </section>

      <section className="section divisions-section" id="divisions">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">FOUR DIVISIONS · ONE PARTNER</span>
              <h2>Procurement capability,<br /><em>built around your sector.</em></h2>
            </div>
            <p>Distinct sourcing specialisms, coordinated through a consistent and accountable engagement process.</p>
          </div>
          <div className="division-grid">
            {divisions.map((division) => (
              <article className="division-card" key={division.number}>
                <div className="division-card-top"><span>{division.number}</span><span aria-hidden="true">↗</span></div>
                <p className="card-kicker">{division.descriptor}</p>
                <h3>{division.name}</h3>
                <p>{division.description}</p>
                <Link href={division.href} aria-label={`Explore ${division.name}`}>Explore division <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section capability-section">
        <div className="container capability-grid">
          <div>
            <span className="eyebrow eyebrow-light">COORDINATED COMMERCIAL SUPPORT</span>
            <h2>From supplier discovery<br />to <em>procurement clarity.</em></h2>
            <p className="section-lede">We help businesses structure sourcing requirements, compare supplier proposals and coordinate agreed procurement activities.</p>
            <Link className="button button-light" href="/services">Explore our services <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="capability-list">
            {capabilities.map((capability, index) => (
              <div className="capability-item" key={capability}><span>0{index + 1}</span><strong>{capability}</strong><span aria-hidden="true">↗</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <div className="section-heading">
            <div><span className="eyebrow">A CLEARER WAY TO ENGAGE</span><h2>Structured sourcing.<br /><em>Decisions stay with you.</em></h2></div>
            <p>Buyers retain approval over suppliers, commercial terms and procurement decisions. Our role is defined for each engagement.</p>
          </div>
          <ol className="process-list">
            {engagementSteps.map((step, index) => <li key={step}><span>0{index + 1}</span><strong>{step}</strong></li>)}
          </ol>
        </div>
      </section>

      <section className="section audience-section">
        <div className="container audience-grid">
          <article className="audience-card audience-buyer">
            <span className="eyebrow">FOR BUYERS</span>
            <h2>Have a sourcing requirement?</h2>
            <p>Tell us what your business needs. We will review the requirement and identify an appropriate next step.</p>
            <Link className="button" href="/buyers">Procurement assistance <span aria-hidden="true">↗</span></Link>
          </article>
          <article className="audience-card audience-supplier">
            <span className="eyebrow">FOR SUPPLIERS</span>
            <h2>Bring your capabilities to the table.</h2>
            <p>Introduce your company, product categories and geographic coverage for potential consideration.</p>
            <Link className="button button-outline" href="/suppliers">Supplier enquiries <span aria-hidden="true">↗</span></Link>
          </article>
        </div>
      </section>

      <section className="closing-cta">
        <div className="container closing-inner">
          <span className="eyebrow eyebrow-light">START WITH THE REQUIREMENT</span>
          <h2>Let’s make your next<br /><em>sourcing decision clearer.</em></h2>
          <Link className="button button-light" href="/contact">Discuss a project <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}
