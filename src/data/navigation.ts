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
  topBarActions: [
    {
      id: "new-events",
      label: "New Events",
      href: "#"
    },
    {
      id: "covid-response",
      label: "COVID-19 Response",
      href: "#"
    },
    {
      id: "donate",
      label: "Donate",
      href: "#",
      icon: "donate"
    }
  ],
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
        { id: "awards", label: "Awards", href: "/about/awards" },
        { id: "core-team", label: "Core Team", href: "#", hasFlyout: true },
        { id: "partners-donors", label: "Our Partners / Donors", href: "/about/partners" },
        { id: "our-policy", label: "Our Policy", href: "/about/policy" }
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
        { id: "publications-toolkit", label: "Toolkit / IEC Materials", href: "#" },
        { id: "publications-case-study", label: "Case Study", href: "/publications/case-studies" },
        { id: "publications-vacancies", label: "Vacancies", href: "#" },
        { id: "publications-news-clips", label: "News Clips", href: "/publications/news-clips" }
      ]
    },
    {
      id: "reports",
      label: "Reports",
      href: "/reports/annual-reports",
      dropdown: [
        {
          id: "reports-financial",
          label: "Financial Reports",
          href: "#",
          hasFlyout: true,
          dropdown: [
            { id: "reports-organisation-financial-status", label: "Organisation Financial Status", href: "/reports/organisation-financial-status" },
            { id: "reports-fcra-financial", label: "FCRA Financial Report", href: "#" }
          ]
        },
        { id: "reports-annual", label: "Annual Reports", href: "/reports/annual-reports" }
      ]
    },
    {
      id: "gallery",
      label: "Gallery",
      href: "/gallery/pictures",
      dropdown: [
        { id: "gallery-pictures", label: "Picture", href: "/gallery/pictures" },
        { id: "gallery-videos", label: "Videos", href: "/gallery/videos" }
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
