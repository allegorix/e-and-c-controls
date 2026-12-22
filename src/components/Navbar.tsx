import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenBrochure: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBrochure }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');

  const navLinks = [
    { id: 'overview', name: 'Overview', href: '#overview' },
    { id: 'expertise', name: 'Expertise', href: '#expertise' },
    { id: 'projects', name: 'Projects', href: '#projects' },
    { id: 'infrastructure', name: 'Resources', href: '#infrastructure' },
    { id: 'quality', name: 'Safety', href: '#quality' },
    { id: 'contact', name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);

      const offsets = navLinks
        .map((link) => {
          const el = document.getElementById(link.id);
          if (!el) return null;
          return { id: link.id, top: el.getBoundingClientRect().top };
        })
        .filter((x): x is { id: string; top: number } => x !== null);

      const current = offsets.filter((o) => o.top <= 200).pop();
      if (current) setActiveSection(current.id);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 border-b border-white/[0.14] ${
        scrolled
          ? 'bg-[#0e151f]/95 backdrop-blur-md'
          : 'bg-[#0e151f]/25 backdrop-blur-[2px]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-6">
        {/* Brand Logo */}
        <a href="#" id="brand-logo" className="flex items-center shrink-0">
          <img
            src="./logo1.png"
            alt="E&C Controls"
            className="h-7 sm:h-8 w-auto object-contain"
          />
        </a>

        {/* Navigation Links + Profile Button */}
        <div className="hidden lg:flex items-center gap-8">
          <nav className="flex items-center gap-7 xl:gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`font-mono text-[10px] uppercase tracking-[0.22em] transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#eef3f8]'
                      : 'text-[#9eb0c4] hover:text-[#eef3f8]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          <button
            onClick={onOpenBrochure}
            id="btn-brochure-nav"
            className="hud-frame px-4 py-2 border border-white/[0.2] hover:border-[#ff9b3d]/60 font-mono text-[10px] uppercase tracking-[0.2em] text-[#eef3f8] hover:text-[#ff9b3d] transition-colors cursor-pointer"
          >
            Profile
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          id="mobile-menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          className="lg:hidden p-2 text-[#eef3f8] hover:text-[#ff9b3d] transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-nav-drawer" className="lg:hidden bg-[#0e151f] border-t border-white/[0.1] px-6 py-5 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#b4c2d1] hover:text-[#ff9b3d] border-b border-white/[0.06] last:border-b-0 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBrochure();
              }}
              className="hud-frame w-full py-3 border border-[#ff9b3d]/50 font-mono text-[11px] uppercase tracking-[0.22em] text-[#ff9b3d] hover:bg-[#ff9b3d]/10 transition-colors"
            >
              Company Profile
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
