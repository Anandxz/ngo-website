export interface ContactItem {
  id: string;
  type: "phone" | "mobile" | "email";
  label: string;
  href: string;
}

export interface TopBarAction {
  id: string;
  label: string;
  href: string;
  icon?: "donate";
}

export interface NavDropdownItem {
  id: string;
  label: string;
  href: string;
  hasFlyout?: boolean;
  dropdown?: NavDropdownItem[];
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  active?: boolean;
  dropdown?: NavDropdownItem[];
}

export interface SiteIdentity {
  logoText: string;
  tagline: string;
  homeHref: string;
}

export interface HeaderNavigationModel {
  identity: SiteIdentity;
  contactItems: ContactItem[];
  topBarActions: TopBarAction[];
  navItems: NavItem[];
}

export const headerNavigation: HeaderNavigationModel = {
  identity: {
    logoText: "EDT",
    tagline: "Empowise development trust",
    homeHref: "/"
  },
  contactItems: [
    {
      id: "office-phone",
      type: "phone",
      label: "+91 9795157896",
      href: "tel:+919795157896"
    },
    {
      id: "mobile-phone",
      type: "mobile",
      label: "+91 6386271375",
      href: "tel:+916386271375"
    },
    {
      id: "email",
      type: "email",
      label: "edt@edt.org",
      href: "mailto:edt@edt.org"
    }
  ],
  // MVP hidden: restore top-bar actions when event and donation targets are ready.
  topBarActions: [],
  navItems: [
    {
      id: "home",
      label: "Home",
      href: "/",
      active: true
    },
    {
      id: "about-us",
      label: "About Us",
      href: "/about",
      dropdown: [
        { id: "about-organisation", label: "About the Organisation", href: "/about" },
        { id: "statutory-status", label: "Statutory Status", href: "/about/statutory-status" },
        { id: "board-directors", label: "Board of Directors", href: "/about/board-of-directors" },
        // MVP hidden: restore Awards, Core Team, and Our Policy when those pages are ready.
        { id: "partners-donors", label: "Our Partners / Donors", href: "/stakeholders/partners" }
      ]
    },
    {
      id: "projects",
      label: "Projects",
      href: "/projects"
    },
    {
      id: "stakeholders",
      label: "Stakeholders",
      href: "/stakeholders/donors",
      dropdown: [
        { id: "stakeholders-donors", label: "Donors", href: "/stakeholders/donors" },
        { id: "stakeholders-beneficiaries", label: "Beneficiaries", href: "/stakeholders/beneficiaries" },
        { id: "stakeholders-network", label: "Network and Partnership", href: "/stakeholders/network-and-partnership" },
        { id: "stakeholders-partners", label: "Our Partners / Donors", href: "/stakeholders/partners" },
      ]
    },
    {
      id: "publications",
      label: "Publications",
      href: "/publications/case-studies",
      dropdown: [
        { id: "publications-case-study", label: "Case Study", href: "/publications/case-studies" },
        // MVP hidden: restore Toolkit / IEC Materials and Vacancies when target pages are ready.
        { id: "publications-news-clips", label: "News Clips", href: "/publications/news-clips" }
      ]
    },
    // MVP hidden: restore Reports when public annual and financial PDF links are real.
    {
      id: "gallery",
      label: "Gallery",
      href: "/gallery/pictures",
      dropdown: [
        { id: "gallery-pictures", label: "Picture", href: "/gallery/pictures" }
        // MVP hidden: restore Videos when video content is ready.
      ]
    },
    {
      id: "contact",
      label: "Contact",
      href: "/contact",
      dropdown: [
        { id: "contact-office", label: "Head Office", href: "/contact" },
        { id: "contact-enquiry", label: "Send Enquiry", href: "/contact" }
      ]
    }
  ]
};
