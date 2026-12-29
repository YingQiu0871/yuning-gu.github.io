'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/lib/i18n/config';
import { navigation, profile } from '@/lib/site-content';

export default function SiteHeader({ lang }: { lang: Locale }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const zh = lang === 'zh';

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !menuOpen) return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  useEffect(() => {
    const desktopNav = window.matchMedia('(min-width: 1001px)');
    const closeOnDesktop = () => {
      if (desktopNav.matches) setMenuOpen(false);
    };
    closeOnDesktop();
    desktopNav.addEventListener('change', closeOnDesktop);
    return () => desktopNav.removeEventListener('change', closeOnDesktop);
  }, []);

  const activePath = pathname.replace(/\/+$/, '') || '/';
  const currentPath = activePath === '/' && lang === 'en' ? '/en' : activePath;
  const isActive = (href: string) =>
    currentPath === href || (href !== `/${lang}` && currentPath.startsWith(`${href}/`));

  const switchLanguage = (nextLang: Locale) => {
    if (pathname === '/') return nextLang === 'en' ? '/en/' : '/zh/';
    if (/^\/(en|zh)(\/|$)/.test(pathname)) {
      return pathname.replace(/^\/(en|zh)/, `/${nextLang}`);
    }
    return `/${nextLang}/`;
  };

  const menuLabel = menuOpen
    ? zh
      ? '关闭导航'
      : 'Close navigation'
    : zh
      ? '打开导航'
      : 'Open navigation';

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link
          className="brand"
          href={`/${lang}/`}
          aria-label={zh ? '返回谷昱宁首页' : `${profile.name} home`}
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-mark" aria-hidden="true">
            YG
          </span>
          <span className="brand-copy">
            <strong>{zh ? profile.chineseName : profile.name}</strong>
            <small>{zh ? profile.name : profile.chineseName}</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label={zh ? '主导航' : 'Primary navigation'}>
          {navigation[lang].map((item) => {
            if (item.external) {
              return (
                <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
                  {item.label}
                </a>
              );
            }
            const active = isActive(item.href);
            return (
              <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <Link
            className="language-link"
            href={switchLanguage(lang === 'en' ? 'zh' : 'en')}
            lang={lang === 'en' ? 'zh' : 'en'}
            hrefLang={lang === 'en' ? 'zh' : 'en'}
            onClick={() => setMenuOpen(false)}
          >
            {lang === 'en' ? '中文' : 'EN'}
          </Link>
          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            aria-label={menuLabel}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav ${menuOpen ? 'is-open' : ''}`}
        aria-label={zh ? '移动端导航' : 'Mobile navigation'}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mobile-nav-inner">
          {navigation[lang].map((item) => {
            if (item.external) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              );
            }
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
