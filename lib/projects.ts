export type Project = {
  title: string
  description: string
  href: string
}

// Edit this list — swap in your real SAP project names and links.
export const profile = {
  handle: "bumbo.oo",
  bio: "SAP projects & experiments",
}

export const projects: Project[] = [
  {
    title: "SAP S/4HANA Migration",
    description: "ECC to S/4HANA conversion project",
    href: "https://example.com",
  },
  {
    title: "Fiori Launchpad",
    description: "Custom Fiori apps & tiles",
    href: "https://example.com",
  },
  {
    title: "ABAP RAP Service",
    description: "RESTful ABAP Programming model",
    href: "https://example.com",
  },
  {
    title: "SAP BTP Extension",
    description: "Cloud Application Programming model",
    href: "https://example.com",
  },
  {
    title: "Integration Suite",
    description: "iFlows & API management",
    href: "https://example.com",
  },
  {
    title: "Analytics Cloud Dashboard",
    description: "SAC stories & planning models",
    href: "https://example.com",
  },
]
