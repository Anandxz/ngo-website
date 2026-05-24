"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";
import { useState } from "react";

import { headerNavigation } from "@/data/navigation";

export function HeaderNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const isHrefActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    if (href !== "#") {
      return pathname === href || pathname.startsWith(`${href}/`);
    }

    return false;
  };

  const isNavItemActive = (item: (typeof headerNavigation.navItems)[number]) => {
    if (item.href === "/" && item.active) {
      return pathname === "/";
    }

    return (
      isHrefActive(item.href) ||
      Boolean(
        item.dropdown?.some(
          (dropdownItem) =>
            isHrefActive(dropdownItem.href) || Boolean(dropdownItem.dropdown?.some((nestedItem) => isHrefActive(nestedItem.href)))
        )
      )
    );
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#dbe7e1] bg-white/92 shadow-[0_14px_34px_rgba(19,35,38,0.08)] backdrop-blur-xl">
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1480px] items-center justify-between px-[18px] py-[8px] md:min-h-[82px] md:px-[32px] lg:px-[44px]">
        <Link
          href={headerNavigation.identity.homeHref}
          className="group flex w-[158px] items-center justify-start md:w-[198px]"
          aria-label="EDT home"
        >
          <Image
            src="/logo.png"
            alt="Empowise Development Trust logo"
            width={2172}
            height={724}
            priority
            className="h-[54px] w-auto object-contain transition duration-300 group-hover:scale-[1.02] group-hover:opacity-90 md:h-[64px]"
            sizes="204px"
          />
        </Link>

        <nav className="hidden items-center justify-end lg:flex" aria-label="Main navigation">
          <ul className="flex items-center">
            {headerNavigation.navItems.map((item, index) => (
              <li key={item.id} className="group relative flex items-center">
                {(() => {
                  const isActive = isNavItemActive(item);

                  return (
                    <>
                {index > 0 ? (
                  <span
                    className="mx-[10px] h-[20px] border-l border-[#d6dfda]"
                    aria-hidden="true"
                  />
                ) : null}

                <Link
                  href={item.href}
                  className={`relative flex items-center gap-[6px] whitespace-nowrap rounded-full px-[2px] py-[10px] font-body text-[14px] font-[800] leading-none tracking-[-0.01em] transition-colors duration-200 after:absolute after:bottom-[3px] after:left-[2px] after:h-[2px] after:w-[calc(100%-4px)] after:origin-left after:scale-x-0 after:rounded-full after:bg-[#b59a44] after:transition-transform after:duration-200 hover:text-[#2f706d] hover:after:scale-x-100 xl:text-[15px] ${
                    isActive ? "text-[#2f706d] after:scale-x-100" : "text-[#132326]"
                  }`}
                  aria-haspopup={item.dropdown ? "menu" : undefined}
                >
                  <span>{item.label}</span>
                  {item.dropdown ? (
                    <ChevronDown className="h-[15px] w-[15px] stroke-[3]" aria-hidden="true" />
                  ) : null}
                </Link>

                {item.dropdown ? (
                  <div className="invisible absolute left-[18px] top-[42px] w-[228px] translate-y-[10px] rounded-[18px] border border-white/20 bg-[#123f3d]/96 p-[8px] opacity-0 shadow-[0_24px_60px_rgba(19,35,38,0.22)] backdrop-blur-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    <ul role="menu" className="space-y-[2px]">
                      {item.dropdown.map((dropdownItem) => (
                        <li key={dropdownItem.id} role="none" className="group/flyout relative">
                          {(() => {
                            const isDropdownActive =
                              isHrefActive(dropdownItem.href) ||
                              Boolean(dropdownItem.dropdown?.some((nestedItem) => isHrefActive(nestedItem.href)));

                            return (
                              <>
                          <Link
                            href={dropdownItem.href}
                            className={`flex min-h-[38px] items-center justify-between rounded-[12px] px-[14px] py-[8px] font-body text-[13px] font-[700] leading-[1.2] text-white transition ${
                              isDropdownActive ? "bg-[#b59a44] text-white" : "hover:bg-white/12"
                            }`}
                            role="menuitem"
                          >
                            <span>{dropdownItem.label}</span>
                            {dropdownItem.hasFlyout ? (
                              <ChevronRight className="ml-[5px] h-[13px] w-[13px] stroke-[3]" aria-hidden="true" />
                            ) : null}
                          </Link>
                                {dropdownItem.dropdown ? (
                                  <div className="invisible absolute left-[calc(100%+8px)] top-0 w-[260px] rounded-[18px] border border-white/20 bg-[#123f3d]/96 p-[8px] opacity-0 shadow-[0_24px_60px_rgba(19,35,38,0.22)] backdrop-blur-xl transition-all duration-200 group-hover/flyout:visible group-hover/flyout:opacity-100">
                                    <ul role="menu" className="space-y-[2px]">
                                      {dropdownItem.dropdown.map((nestedItem) => {
                                        const isNestedActive = isHrefActive(nestedItem.href);

                                        return (
                                          <li key={nestedItem.id} role="none">
                                            <Link
                                              href={nestedItem.href}
                                              className={`flex min-h-[38px] items-center rounded-[12px] px-[14px] py-[8px] font-body text-[13px] font-[700] leading-[1.2] text-white transition ${
                                                isNestedActive ? "bg-[#b59a44]" : "hover:bg-white/12"
                                              }`}
                                              role="menuitem"
                                            >
                                              {nestedItem.label}
                                            </Link>
                                          </li>
                                        );
                                      })}
                                    </ul>
                                  </div>
                                ) : null}
                              </>
                            );
                          })()}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                    </>
                  );
                })()}
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="flex h-[44px] w-[44px] items-center justify-center rounded-full border border-[#d6dfda] bg-[#fbf7ec] text-[#123f3d] shadow-[0_10px_24px_rgba(19,35,38,0.08)] lg:hidden"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          {isMenuOpen ? <X className="h-[24px] w-[24px]" /> : <Menu className="h-[24px] w-[24px]" />}
        </button>
      </div>

      {isMenuOpen ? (
        <nav className="absolute left-0 top-full z-40 w-full border-t border-[#dbe7e1] bg-white/98 px-[18px] py-[14px] shadow-[0_18px_44px_rgba(19,35,38,0.16)] backdrop-blur-xl lg:hidden" aria-label="Mobile navigation">
          <ul className="flex flex-col">
            {headerNavigation.navItems.map((item) => (
              <li key={item.id} className="border-b border-[#e9eee9] py-[10px]">
                {(() => {
                  const isActive = isNavItemActive(item);

                  return (
                    <>
                <Link
                  href={item.href}
                  className={`flex items-center justify-between font-body text-[15px] font-[800] ${
                    isActive ? "text-[#2f706d]" : "text-[#132326]"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>{item.label}</span>
                  {item.dropdown ? <ChevronDown className="h-[16px] w-[16px]" aria-hidden="true" /> : null}
                </Link>

                {item.dropdown ? (
                  <ul className="mt-[9px] rounded-[16px] bg-[#123f3d] p-[7px]">
                    {item.dropdown.map((dropdownItem) => (
                      <li key={dropdownItem.id}>
                        {(() => {
                          const isDropdownActive =
                            isHrefActive(dropdownItem.href) ||
                            Boolean(dropdownItem.dropdown?.some((nestedItem) => isHrefActive(nestedItem.href)));

                          return (
                            <>
                        <Link
                          href={dropdownItem.href}
                          className={`flex items-center justify-between rounded-[11px] px-[14px] py-[9px] font-body text-[13px] font-[700] text-white ${
                            isDropdownActive ? "bg-[#b59a44]" : ""
                          }`}
                          onClick={() => setIsMenuOpen(false)}
                        >
                          <span>{dropdownItem.label}</span>
                          {dropdownItem.hasFlyout ? <ChevronRight className="h-[14px] w-[14px]" aria-hidden="true" /> : null}
                        </Link>
                              {dropdownItem.dropdown ? (
                                <ul className="rounded-[12px] bg-white/8">
                                  {dropdownItem.dropdown.map((nestedItem) => {
                                    const isNestedActive = isHrefActive(nestedItem.href);

                                    return (
                                      <li key={nestedItem.id}>
                                        <Link
                                          href={nestedItem.href}
                                          className={`flex items-center px-[28px] py-[8px] font-serifDisplay text-[13px] font-[900] text-white ${
                                            isNestedActive ? "bg-[#b59a44]" : ""
                                          }`}
                                          onClick={() => setIsMenuOpen(false)}
                                        >
                                          {nestedItem.label}
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                              ) : null}
                            </>
                          );
                        })()}
                      </li>
                    ))}
                  </ul>
                ) : null}
                    </>
                  );
                })()}
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
