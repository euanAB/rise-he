/**
 * Demo tenant for the P0 shell. Logos and the example-data line come from here,
 * not from literals in the layout. Real tenant resolution arrives with the database.
 */
export const demoTenant = {
  slug: "bucks",
  displayName: "Bucks New University",
  shortName: "Bucks",
  environment: "demo" as const,
  riseLogoSrc: "/brand/rise-he-logo.png",
  riseLogoAlt: "RISE HE",
  logoSrc: "/brand/bnu-logo.svg",
  logoAlt: "Buckinghamshire New University",
  exampleDataLabel: "Example data — not Buckinghamshire New University performance",
}

export const demoUser = {
  name: "Euan M",
  initials: "EM",
  role: "University admin",
}
