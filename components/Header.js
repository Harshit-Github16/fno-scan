'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sun, Moon, Menu, X, Activity } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Option Chain', href: '/option-chain' },
    { name: 'Scanner', href: '/scanner' },
    { name: 'PCR', href: '/pcr' },
    { name: 'Max Pain', href: '/max-pain' },
    { name: 'Support & Resistance', href: '/support-resistance' },
    { name: 'India VIX', href: '/india-vix' },
    { name: 'Expiry Analysis', href: '/expiry-analysis' },
    { name: 'F&O Stocks', href: '/fno-stocks' },
    { name: 'OI Analysis', href: '/oi-analysis' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-custom bg-bg-primary/80 backdrop-blur-md transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 shrink-0 group">
            <div className="p-2 bg-brand-gold/10 rounded-lg group-hover:bg-brand-gold/20 transition-colors">
              <Activity className="h-6 w-6 text-brand-gold" />
            </div>
            <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-brand-gold to-yellow-500 bg-clip-text text-transparent">
              F&amp;O Scan
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-1 overflow-x-auto py-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'bg-brand-gold/15 text-brand-gold'
                      : 'text-text-secondary hover:text-text-primary hover:bg-bg-secondary'
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Actions (Theme toggle + Mobile menu button) */}
          <div className="flex items-center space-x-2">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-secondary transition-all duration-200"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5 text-brand-gold" /> : <Moon className="h-5 w-5 text-brand-gold" />}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 xl:hidden rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-secondary transition-all duration-200"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-border-custom bg-bg-primary px-4 pt-2 pb-4 space-y-1 transition-all duration-300">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-brand-gold/15 text-brand-gold'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-secondary'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
