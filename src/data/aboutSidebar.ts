import type { SidebarItem } from "@/components/AboutSidebar";

export const aboutSidebarItems: SidebarItem[] = [
  { id: "about-us", label: "About Us", href: "/about" },
  { id: "statutory-status", label: "Statutory Status", href: "/about/statutory-status" },
  { id: "board-directors", label: "Board of Directors", href: "/about/board-of-directors" },
  { id: "awards", label: "Awards", href: "/about/awards" },
  { id: "core-team", label: "Core Team", href: "#", hasDropdown: true },
  { id: "our-partners", label: "Our Partners", href: "/about/partners" },
  { id: "our-policy", label: "Our Policy", href: "/about/policy" }
];
