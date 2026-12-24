"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from "lucide-react"
import { Brand } from "@/components/brand"
import { industryLinks, serviceLinks, site } from "@/lib/site"

type DropdownKey = "services" | "industries"

export function SiteHeader() {
  const pathname = usePathname()
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null)
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const mobileOpen = mobileOpenPath === pathname
  const closeMobile = () => setMobileOpenPath(null)

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) setOpenDropdown(null)
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenDropdown(null)
    }
    document.addEventListener("pointerdown", handlePointerDown)
    document.addEventListener("keydown", handleKeyDown)
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown)
      document.removeEventListener("keydown", handleKeyDown)
      if (closeTimer.current) clearTimeout(closeTimer.current)
    }
  }, [])

  const openNow = (key: DropdownKey) => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
    setOpenDropdown(key)
  }

  const closeSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 140)
  }

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)
  const isServicesActive = pathname.startsWith("/services")
  const isIndustriesActive = industryLinks.some(({ href }) => isActive(href))

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Brand
          onClick={() => {
            closeMobile()
            setOpenDropdown(null)
          }}
        />
        <nav className="site-nav" aria-label="Main navigation" ref={navRef}>
          <ul className="site-nav__list">
            <li
              className="site-nav__item"
              onMouseEnter={() => openNow("services")}
              onMouseLeave={closeSoon}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpenDropdown(null)
              }}
            >
              <button
                type="button"
                className={`site-nav__trigger${isServicesActive ? " is-active" : ""}`}
                aria-expanded={openDropdown === "services"}
                aria-controls="nav-services"
                onClick={() => setOpenDropdown((prev) => (prev === "services" ? null : "services"))}
              >
                Services
                <ChevronDown aria-hidden="true" className="site-nav__chevron" />
              </button>
              <div id="nav-services" className="site-nav__panel site-nav__panel--wide" hidden={openDropdown !== "services"}>
                <div className="site-nav__grid">
                  {serviceLinks.map((link) => (
                    <Link key={link.href} href={link.href} className="site-nav__link" onClick={() => setOpenDropdown(null)}>
                      <span className="site-nav__link-name">{link.label}</span>
                      <span className="site-nav__link-desc">{link.description}</span>
                    </Link>
                  ))}
                </div>
                <Link href="/services" className="site-nav__all" onClick={() => setOpenDropdown(null)}>
                  All services <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </li>
            <li
              className="site-nav__item"
              onMouseEnter={() => openNow("industries")}
              onMouseLeave={closeSoon}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) setOpenDropdown(null)
              }}
            >
              <button
                type="button"
                className={`site-nav__trigger${isIndustriesActive ? " is-active" : ""}`}
                aria-expanded={openDropdown === "industries"}
                aria-controls="nav-industries"
                onClick={() => setOpenDropdown((prev) => (prev === "industries" ? null : "industries"))}
              >
                Industries
                <ChevronDown aria-hidden="true" className="site-nav__chevron" />
              </button>
              <div id="nav-industries" className="site-nav__panel" hidden={openDropdown !== "industries"}>
                {industryLinks.map((link) => (
                  <Link key={link.href} href={link.href} className="site-nav__link" onClick={() => setOpenDropdown(null)}>
                    <span className="site-nav__link-name">{link.label}</span>
                    <span className="site-nav__link-desc">{link.description}</span>
                  </Link>
                ))}
                <Link href="/#industries" className="site-nav__all" onClick={() => setOpenDropdown(null)}>
                  Industry overview <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            </li>
            <li>
              <Link href="/#how-it-works" className="site-nav__plain">
                How it works
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className={`site-nav__plain${isActive("/about") ? " is-active" : ""}`}
                aria-current={isActive("/about") ? "page" : undefined}
              >
                About
              </Link>
            </li>
          </ul>
        </nav>
        <div className="site-header__actions">
          <a
            className="button button--primary header-call"
            href={site.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics="book_call"
            data-analytics-source="header"
          >
            Book a 15-minute call
            <ArrowUpRight aria-hidden="true" />
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setMobileOpenPath(mobileOpen ? null : pathname)
              setOpenDropdown(null)
            }}
          >
            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          <div className="mobile-nav__group">
            <p className="mobile-nav__title">Services</p>
            {serviceLinks.map((link) => (
              <Link key={link.href} href={link.href} className="mobile-nav__link" onClick={closeMobile}>
                {link.label}
              </Link>
            ))}
            <Link href="/services" className="mobile-nav__link mobile-nav__link--all" onClick={closeMobile}>
              All services
            </Link>
          </div>
          <div className="mobile-nav__group">
            <p className="mobile-nav__title">Industries</p>
            {industryLinks.map((link) => (
              <Link key={link.href} href={link.href} className="mobile-nav__link" onClick={closeMobile}>
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mobile-nav__group mobile-nav__group--plain">
            <Link href="/#how-it-works" className="mobile-nav__link" onClick={closeMobile}>
              How it works
            </Link>
            <Link href="/about" className="mobile-nav__link" onClick={closeMobile}>
              About
            </Link>
          </div>
          <a
            className="button button--primary mobile-nav__cta"
            href={site.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics="book_call"
            data-analytics-source="mobile-menu"
            onClick={closeMobile}
          >
            Book a 15-minute call
            <ArrowUpRight aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  )
}
