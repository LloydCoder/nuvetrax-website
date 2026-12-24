import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { contentPageSlugs } from "../app/[...slug]/page";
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
    expect(contentPageSlugs).toEqual(expect.arrayContaining([
      "about", "divisions", "services", "industries", "buyers", "suppliers",
      "insights", "contact", "corporate-information", "privacy", "terms",
      "divisions/industrial", "divisions/infrastructure", "divisions/energy", "divisions/global"
    ]));
    expect(new Set(contentPageSlugs).size).toBe(contentPageSlugs.length);
  });

  it("keeps navigation available across tablet and mobile breakpoints", () => {
    const stylesheet = readFileSync("app/globals.css", "utf8");
    const tabletStart = stylesheet.indexOf("@media (max-width: 1050px)");
    const mobileStart = stylesheet.indexOf("@media (max-width: 700px)", tabletStart);
    expect(tabletStart).toBeGreaterThanOrEqual(0);
    expect(mobileStart).toBeGreaterThan(tabletStart);
    const tabletRules = stylesheet.slice(tabletStart, mobileStart);
    expect(tabletRules).toContain(".desktop-nav { display: none;");
    expect(tabletRules).toContain(".mobile-nav { display: block;");
    expect(stylesheet).toContain("@media (max-width: 700px)");
  });
});
