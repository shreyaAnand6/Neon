import { useEffect, useState } from 'react';
import { HEADER_DATA } from '../data/neon';
import { useEnquiry } from '../context/EnquiryContext';
import { BrandMark } from './BrandMark';
import { Icon } from './Icons';

/**
 * Section 1 — Corporate Header & Sticky Navigation
 * Includes desktop anchor navigation, active state tracking,
 * Request a Quote CTA, and responsive mobile drawer.
 */
export function Header() {
  const { openDrawer } = useEnquiry();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1024 && menuOpen) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const sectionIds = HEADER_DATA.navLinks
      .map((link) => link.href.replace('#', ''))
      .filter(Boolean);

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: [0.1, 0.25, 0.5],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href) => {
    setActiveHref(href);
    setMenuOpen(false);
  };

  return (
    <header
      id={HEADER_DATA.id}
      className={`site-header${isScrolled ? ' site-header--scrolled' : ''}`}
    >
      <div className="container site-header__inner">
        <a
          href="#home"
          className="site-header__brand"
          aria-label={HEADER_DATA.logoLabel}
          onClick={() => handleNavClick('#home')}
        >
          <BrandMark tone="dark" />
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          <ul className="site-nav__list">
            {HEADER_DATA.navLinks.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`site-nav__link${isActive ? ' is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => handleNavClick(link.href)}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            className="btn btn--primary btn--compact"
            onClick={() => {
              setMenuOpen(false);
              openDrawer({ enquiryIntent: 'quote' }, 'header');
            }}
          >
            {HEADER_DATA.cta.label}
            <Icon name="arrowRight" size={16} />
          </button>
        </nav>

        <button
          type="button"
          className="site-header__toggle"
          aria-label={HEADER_DATA.mobileMenuLabel}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`mobile-nav${menuOpen ? ' is-open' : ''}`}
      >
        <div className="container mobile-nav__inner">
          <nav aria-label="Mobile navigation">
            <ul className="mobile-nav__list">
              {HEADER_DATA.navLinks.map((link) => {
                const isActive = activeHref === link.href;
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={`mobile-nav__link${isActive ? ' is-active' : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => handleNavClick(link.href)}
                    >
                      <span>{link.label}</span>
                      <Icon name="chevronRight" size={16} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <button
            type="button"
            className="btn btn--primary mobile-nav__cta"
            onClick={() => {
              setMenuOpen(false);
              openDrawer({ enquiryIntent: 'quote' }, 'header-mobile');
            }}
          >
            {HEADER_DATA.cta.label}
            <Icon name="arrowRight" size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
