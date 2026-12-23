"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // The hosting platform should capture the error; do not expose details to visitors.
    console.error("Unhandled application error", error.digest ?? "no-digest");
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#142a43", color: "#ffffff", fontFamily: "Arial, sans-serif" }}>
        <main style={{ minHeight: "100vh", display: "grid", placeContent: "center", padding: "32px", textAlign: "center" }}>
          <p style={{ color: "#d5b477", letterSpacing: ".16em", fontSize: "11px", fontWeight: 700 }}>NUVETRAX LIMITED</p>
          <h1 style={{ fontSize: "clamp(30px, 5vw, 48px)", marginBottom: "12px" }}>We couldn’t load this page.</h1>
          <p style={{ maxWidth: "520px", color: "#c1ccd7", lineHeight: 1.7 }}>
            An unexpected error occurred. Please try again. No technical details have been exposed.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{ justifySelf: "center", marginTop: "20px", padding: "14px 22px", border: 0, background: "#ffffff", color: "#142a43", fontWeight: 700, cursor: "pointer" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
