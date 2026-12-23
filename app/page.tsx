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

const divisionImages: Record<string, { image: string; alt: string; credit: string; href: string }> = {
  "/divisions/industrial": {
    image: "https://images.unsplash.com/photo-1764835994645-3faa2c40f708?auto=format&fit=crop&w=1000&q=85",
    alt: "Precision machinery and automated production equipment inside a factory",
    credit: "Photo: Xing Bowen / Unsplash",
    href: "https://unsplash.com/photos/industrial-machinery-in-a-large-factory-setting-mMgC9U15XR0"
  },
  "/divisions/infrastructure": {
    image: "https://images.unsplash.com/photo-1724113595861-93b16bc264a5?auto=format&fit=crop&w=1000&q=85",
    alt: "Tower crane and building structure at an active construction site",
    credit: "Photo: Chad Montgomery / Unsplash",
    href: "https://unsplash.com/photos/a-crane-is-standing-in-front-of-a-building-under-construction-rjnLNuJFins"
  },
  "/divisions/energy": {
    image: "https://images.unsplash.com/photo-1630770147528-3c38bc9e05a6?auto=format&fit=crop&w=1000&q=85",
    alt: "Rows of solar panels generating renewable electricity",
    credit: "Photo: Michael Förtsch / Unsplash",
    href: "https://unsplash.com/photos/solar-panels-on-green-grass-field-under-blue-sky-during-daytime-rZL_9d_bqSE"
  },
  "/divisions/global": {
    image: "https://images.unsplash.com/photo-1776805860860-24bebf6c6e41?auto=format&fit=crop&w=1000&q=85",
    alt: "Commercial port with container cranes and freight vessels",
    credit: "Photo: Ernesto Samaniego / Unsplash",
    href: "https://unsplash.com/photos/industrial-port-with-large-cranes-and-shipping-containers-kOHCwGt68k8"
  }
};

const heroImage = "https://images.unsplash.com/photo-1759503452557-6cddb2a7f4a1?auto=format&fit=crop&w=1800&q=88";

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
          <div
            className="hero-visual hero-photo"
            role="img"
            aria-label="Industrial waterfront with cranes, vessels and commercial freight infrastructure"
            style={{ backgroundImage: `linear-gradient(180deg, rgba(9, 25, 42, .04) 30%, rgba(9, 25, 42, .68) 100%), url("${heroImage}")` }}
          >
            <div className="visual-caption"><span>GLOBAL NETWORKS</span><span>SUPPLY. CONNECTED.</span></div>
            <a className="photo-credit" href="https://unsplash.com/photos/industrial-waterfront-with-cranes-and-barges-6VRCtQVuJ0c" target="_blank" rel="noreferrer">Photo: Mike Hindle / Unsplash</a>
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
            {divisions.map((division) => {
              const visual = divisionImages[division.href];
              return (
                <article className="division-card" key={division.number}>
                  <div
                    className="division-card-image"
                    role="img"
                    aria-label={visual.alt}
                    style={{ backgroundImage: `linear-gradient(180deg, rgba(12, 31, 50, .02), rgba(12, 31, 50, .24)), url("${visual.image}")` }}
                  >
                    <span>{division.number}</span>
                    <a href={visual.href} target="_blank" rel="noreferrer" aria-label={`View image source: ${visual.credit}`}>↗</a>
                  </div>
                  <p className="card-kicker">{division.descriptor}</p>
                  <h3>{division.name}</h3>
                  <p>{division.description}</p>
                  <Link href={division.href} aria-label={`Explore ${division.name}`}>Explore division <span aria-hidden="true">→</span></Link>
                </article>
              );
            })}
          </div>
          <p className="image-credit-note">Editorial photography: Unsplash contributors. Images illustrate the sectors and do not represent NUVETRAX-owned facilities or completed projects.</p>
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
