import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import './Navbar.css';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <a
          className="navbar-brand"
          href="#home"
          onClick={() => setIsOpen(false)}
          aria-label="Adeesha, back to home"
        >
          <span className="brand-monogram">A</span>
          <span>ADEESHA</span>
        </a>
        <button
          className="navbar-toggle"
          type="button"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <div
          className={`navbar-menu${isOpen ? ' is-open' : ''}`}
          id="primary-navigation"
        >
          {links.map((link) => (
            <a
              className="navbar-link"
              href={link.href}
              key={link.href}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            className="navbar-contact"
            href="#contact"
            onClick={() => setIsOpen(false)}
          >
            Let&apos;s talk <ArrowUpRight size={15} strokeWidth={1.7} />
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
