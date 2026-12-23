import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" className="content-page">
      <section className="content-hero">
        <div className="container content-hero-inner">
          <span className="eyebrow">404 · PAGE NOT FOUND</span>
          <h1>This page isn’t available.</h1>
          <p>The page may have moved or the address may be incorrect.</p>
          <Link className="button" href="/">Return to homepage <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
    </main>
  );
}
