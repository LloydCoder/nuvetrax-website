import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { divisions, engagementSteps, primaryNavigation } from "../lib/site";

describe("NUVETRAX site content", () => {
  it("provides unique, non-empty primary navigation destinations", () => {
    const destinations = primaryNavigation.map((item) => item.href);

    expect(destinations.every((href) => href.startsWith("/"))).toBe(true);
    expect(new Set(destinations).size).toBe(destinations.length);
    expect(primaryNavigation.every((item) => item.label.trim().length > 0)).toBe(true);
  });

  it("defines exactly four distinct business divisions", () => {
    expect(divisions).toHaveLength(4);
    expect(new Set(divisions.map((division) => division.href)).size).toBe(4);
    expect(divisions.every((division) => division.name.startsWith("NUVETRAX "))).toBe(true);
  });

  it("describes a buyer-approved procurement workflow", () => {
    expect(engagementSteps).toContain("Obtain buyer approval");
    expect(engagementSteps[0]).toBe("Define the requirement");
  });
  it("declares every corporate information and division route", () => {
    const routeSource = readFileSync("app/[...slug]/page.tsx", "utf8");
    expect(routeSource).toContain("Object.keys(pages)");
    const expectedSlugs = [
      "about", "divisions", "services", "industries", "buyers", "suppliers",
      "insights", "contact", "corporate-information", "privacy", "terms",
      "divisions/industrial", "divisions/infrastructure", "divisions/energy", "divisions/global"
    ];
    for (const slug of expectedSlugs) {
      expect(routeSource).toContain(`"${slug}"`);
    }
  });
  it("keeps navigation available across tablet and mobile breakpoints", () => {
    const stylesheet = readFileSync("app/globals.css", "utf8");
    const tabletBreakpoint = stylesheet.match(/@media \\(max-width: 1050px\\) \\{([\\s\\S]*?)\\n\\}/);
    expect(tabletBreakpoint?.[1]).toContain(".mobile-nav { display: block;");
    expect(stylesheet).toContain("@media (max-width: 700px)");
  });

});
