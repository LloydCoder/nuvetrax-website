export const primaryNavigation = [
  { label: "About", href: "/about" },
  { label: "Divisions", href: "/divisions" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Buyers", href: "/buyers" },
  { label: "Suppliers", href: "/suppliers" },
  { label: "Insights", href: "/insights" }
] as const;

export const divisions = [
  {
    number: "01",
    name: "NUVETRAX Industrial",
    descriptor: "Industrial procurement",
    description: "Equipment, machinery, spare parts and essential MRO supply for industrial operations.",
    href: "/divisions/industrial"
  },
  {
    number: "02",
    name: "NUVETRAX Infrastructure",
    descriptor: "Construction & infrastructure",
    description: "Building materials, construction equipment and coordinated project procurement.",
    href: "/divisions/infrastructure"
  },
  {
    number: "03",
    name: "NUVETRAX Energy",
    descriptor: "Energy & renewables",
    description: "Solar equipment, energy storage, inverter systems and electrical infrastructure sourcing.",
    href: "/divisions/energy"
  },
  {
    number: "04",
    name: "NUVETRAX Global",
    descriptor: "Global sourcing & trade",
    description: "International supplier discovery, buyer sourcing and trade-facilitation coordination.",
    href: "/divisions/global"
  }
] as const;

export const engagementSteps = [
  "Define the requirement",
  "Identify potential suppliers",
  "Coordinate quotations",
  "Obtain buyer approval",
  "Coordinate the agreed engagement"
] as const;
