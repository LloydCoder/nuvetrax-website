import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { divisions } from "@/lib/site";

type PageContent = {
  title: string;
  intro: string;
  eyebrow: string;
  points: string[];
};

const pages: Partial<Record<string, PageContent>> = {
  about: {
    eyebrow: "ABOUT NUVETRAX",
    title: "A focused partner for global sourcing.",
    intro: "NUVETRAX LIMITED is building a business around industrial procurement, infrastructure sourcing, energy systems and international trade facilitation.",
    points: ["A clearly defined scope for every engagement", "Buyer approval over suppliers and commercial terms", "Transparent coordination and documented communication"]
  },
  divisions: {
    eyebrow: "OUR DIVISIONS",
    title: "Four specialist sourcing divisions.",
    intro: "Our operating model brings together four complementary areas of sourcing and procurement support.",
    points: divisions.map((division) => division.name)
  },
  services: {
    eyebrow: "SERVICES",
    title: "Practical support across the sourcing process.",
    intro: "Engagements can include supplier discovery, RFQ coordination, quotation analysis, procurement coordination, commercial representation and trade intelligence.",
    points: ["Supplier discovery and sourcing", "RFQ and quotation coordination", "Managed procurement coordination", "International trade facilitation", "Commercial representation", "Trade and supplier intelligence"]
  },
  industries: {
    eyebrow: "INDUSTRIES",
    title: "Sourcing support across essential sectors.",
    intro: "NUVETRAX is structured to support businesses operating across industrial, infrastructure, energy and international trade environments.",
    points: ["Manufacturing and industrial operations", "Construction and infrastructure", "Energy and renewable systems", "Commercial and international trade"]
  },
  buyers: {
    eyebrow: "FOR BUYERS",
    title: "Start with the requirement.",
    intro: "Share the product, equipment or supply requirement your business needs to address. We will review the scope and determine whether an engagement is appropriate.",
    points: ["Describe the requirement and intended application", "Share specifications and target quantities", "Confirm destination and timing expectations", "Retain approval over supplier selection and transaction terms"]
  },
  suppliers: {
    eyebrow: "FOR SUPPLIERS",
    title: "Introduce your capabilities.",
    intro: "NUVETRAX welcomes relevant supplier enquiries across its operating divisions. A submission is an introduction for consideration, not an approval or verification.",
    points: ["Company profile and registration details", "Product and service categories", "Geographic coverage and export capability", "Relevant technical and compliance documentation"]
  },
  insights: {
    eyebrow: "INSIGHTS",
    title: "Research for better trade decisions.",
    intro: "Our insights programme will cover sourcing, procurement, industrial supply, energy markets and international trade.",
    points: ["Supplier and market intelligence", "Procurement and RFQ guides", "Trade and supply-chain explainers"]
  },
  contact: {
    eyebrow: "CONTACT",
    title: "Tell us what your business needs.",
    intro: "For now, contact details and enquiry channels will be published after the company confirms its official public contact information.",
    points: ["Buyer and procurement enquiries", "Supplier introductions", "Commercial and representation enquiries"]
  },
  "divisions/industrial": {
    eyebrow: "DIVISION 01",
    title: "NUVETRAX Industrial",
    intro: "Industrial procurement support for equipment, machinery, spare parts and operational supplies.",
    points: ["Industrial equipment sourcing", "Machinery and spare-parts procurement", "Mechanical and engineering supplies", "Industrial electrical procurement", "MRO procurement"]
  },
  "divisions/infrastructure": {
    eyebrow: "DIVISION 02",
    title: "NUVETRAX Infrastructure",
    intro: "Sourcing and procurement coordination for construction and infrastructure requirements.",
    points: ["Building materials sourcing", "Construction equipment procurement", "Civil engineering supplies", "Plumbing and mechanical supplies", "Structural and fabrication materials"]
  },
  "divisions/energy": {
    eyebrow: "DIVISION 03",
    title: "NUVETRAX Energy",
    intro: "Sourcing support for energy systems, electrical infrastructure and renewable-energy projects.",
    points: ["Solar equipment sourcing", "Energy storage procurement", "Inverter and power systems", "Electrical infrastructure procurement", "Renewable project procurement"]
  },
  "corporate-information": {
    eyebrow: "CORPORATE INFORMATION",
    title: "Company information and engagement principles.",
    intro: "NUVETRAX LIMITED is a Nigerian private company limited by shares. Public company particulars and statutory status should be checked against current Corporate Affairs Commission records.",
    points: ["Registered name: NUVETRAX LIMITED", "Registration number: RC 10087464", "Company type: Private company limited by shares", "Business enquiries are subject to written scope and agreed terms", "Regulated or specialist services are undertaken only where appropriately authorised or through qualified providers"]
  },
  privacy: {
    eyebrow: "PRIVACY",
    title: "Privacy and information handling.",
    intro: "This website is an informational corporate website. It does not currently provide an online enquiry form, customer account, file upload or payment facility. Do not send confidential, personal or commercially sensitive information through an unapproved channel.",
    points: ["The site is not intended to collect procurement submissions at this stage", "No file upload or customer portal is currently provided", "Technical hosting logs may be processed by the eventual hosting provider to operate and secure the website", "If enquiry functionality or analytics is introduced, this notice must be updated before collection begins", "Privacy requests and the final data-controller contact channel will be published after the company confirms its official contact details"]
  },
  terms: {
    eyebrow: "WEBSITE TERMS",
    title: "Terms of use.",
    intro: "This website provides general information about NUVETRAX LIMITED and its intended sourcing, procurement and trade-facilitation activities. Website content is not a quotation, offer, contract, professional certification or guarantee of supplier or product performance.",
    points: ["Any engagement is subject to a separately agreed written scope and contract", "Buyers retain approval over suppliers, prices and transaction terms unless expressly agreed otherwise", "Supplier introductions or information are not a guarantee, certification or endorsement", "NUVETRAX does not represent itself as a customs broker, carrier, insurer, lender, payment provider, testing laboratory or certification body merely by coordinating an engagement", "Third-party product, supplier and market information should be independently assessed before a transaction", "Website content may be updated or withdrawn without notice", "Applicable law and dispute provisions must be set out in the signed agreement governing a specific engagement"]
  },
  "divisions/global": {
    eyebrow: "DIVISION 04",
    title: "NUVETRAX Global",
    intro: "International supplier and buyer sourcing with trade-facilitation and commercial coordination.",
    points: ["International supplier sourcing", "International buyer sourcing", "Import procurement coordination", "Export market facilitation", "Commercial agency and representation"]
  }
};

export const contentPageSlugs = Object.keys(pages);

function getPageContent(slug: string[]) {
  return pages[slug.join("/")];
}

export function generateStaticParams() {
  return contentPageSlugs.map((key) => ({ slug: key.split("/") }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getPageContent(slug);
  return page ? { title: page.title, description: page.intro } : {};
}

export default async function ContentPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const page = getPageContent(slug);
  if (!page) notFound();

  return (
    <main id="main-content" className="content-page">
      <section className="content-hero">
        <div className="container content-hero-inner">
          <span className="eyebrow">{page.eyebrow}</span>
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
        </div>
      </section>
      <section className="container content-body">
        <div className="content-panel">
          <span className="eyebrow">SCOPE & CAPABILITIES</span>
          <ul>{page.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </div>
        <aside className="content-aside">
          <span className="eyebrow">NEXT STEP</span>
          <h2>Discuss a requirement.</h2>
          <p>Share the context of your enquiry so the appropriate engagement scope can be considered.</p>
          <Link className="button" href="/contact">Contact NUVETRAX <span aria-hidden="true">↗</span></Link>
        </aside>
      </section>
    </main>
  );
}
