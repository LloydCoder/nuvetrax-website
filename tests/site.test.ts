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
  it("generates every corporate information and division route", async () => {
    const routeSource = readFileSync("app/[...slug]/page.tsx", "utf8");
    expect(routeSource).toContain("Object.keys(pages)");
    expect(routeSource).toEqual(expect.stringContaining(
      "about",
      "divisions",
      "services",
      "industries",
      "buyers",
      "suppliers",
      "insights",
      "contact",
      "corporate-information",
      "privacy",
      "terms",
      "divisions/industrial",
      "divisions/infrastructure",
      "divisions/energy",
      "\"divisions/global\""
    ));
  });

});
