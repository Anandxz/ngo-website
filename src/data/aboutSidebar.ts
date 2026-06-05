import type { SidebarItem } from "@/components/AboutSidebar";

export const aboutSidebarItems: SidebarItem[] = [
  { id: "about-us", label: "About Us", href: "/about" },
  { id: "statutory-status", label: "Statutory Status", href: "/about/statutory-status" },
  { id: "board-directors", label: "Board of Directors", href: "/about/board-of-directors" }
  // MVP hidden: restore Awards, Core Team, Our Partners, and Our Policy when those pages are ready.
];
