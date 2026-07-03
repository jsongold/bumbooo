import type { LucideIcon } from "lucide-react"
import {
  Boxes,
  LayoutGrid,
  Code2,
  Cloud,
  Workflow,
  BarChart3,
} from "lucide-react"

export type Project = {
  title: string
  description: string
  href: string
  icon: LucideIcon
}

// Edit this list — swap in your real SAP project names and links.
export const profile = {
  handle: "bumbooo",
  bio: "list your private projects",
}

export const projects: Project[] = [
  {
    title: "Network Security Check",
    description: "Simple public Wi-Fi safety guide",
    href: "/network_security_check_doc.html",
    icon: Boxes,
  },
  {
    title: "Fiori Launchpad",
    description: "Custom Fiori apps & tiles",
    href: "https://example.com",
    icon: LayoutGrid,
  },
  {
    title: "ABAP RAP Service",
    description: "RESTful ABAP Programming model",
    href: "https://example.com",
    icon: Code2,
  },
  {
    title: "SAP BTP Extension",
    description: "Cloud Application Programming model",
    href: "https://example.com",
    icon: Cloud,
  },
  {
    title: "Integration Suite",
    description: "iFlows & API management",
    href: "https://example.com",
    icon: Workflow,
  },
  {
    title: "Analytics Cloud Dashboard",
    description: "SAC stories & planning models",
    href: "https://example.com",
    icon: BarChart3,
  },
]
