import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

function Wordmark({ onClick, overDark }: { onClick?: () => void; overDark: boolean }) {
  return (
    <a
      href="#home"
      onClick={onClick}
      className={`font-serif text-[1.6rem] font-medium tracking-wide transition-colors duration-300 hover:text-champagne-300 ${
        overDark ? 'text-ivory-50' : 'text-espresso-800'
      }`}
      aria-label="ÉLAN Beauty Studio — back to top"
    >
      ÉLAN
      <span
        className={`ml-2 align-middle font-sans text-[10px] font-semibold uppercase tracking-widest2 ${
          overDark ? 'text-champagne-300' : 'text-champagne-500'
        }`}
      >
        Beauty Studio
      </span>
    </a>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ivory-100/95 shadow-[0_1px_0_0_rgba(62,51,42,0.08)] backdrop-blur'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
        <Wordmark overDark={!scrolled} />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`text-[0.8rem] font-medium uppercase tracking-widest2 transition-colors duration-300 hover:text-champagne-300 ${
                    scrolled ? 'text-espresso-600' : 'text-ivory-100'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a href="#appointment" className="btn-primary hidden lg:inline-flex">
          Book Now
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className={`rounded-sm p-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-400 lg:hidden ${
            scrolled ? 'text-espresso-700 hover:text-champagne-500' : 'text-ivory-50 hover:text-champagne-300'
          }`}
        >
          {open ? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`fixed inset-0 top-0 z-40 bg-ivory-50 transition-all duration-500 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="flex h-full flex-col justify-center px-8">
          <ul className="space-y-2">
            {navLinks.map((link, i) => (
              <li key={link.href} style={{ transitionDelay: `${i * 60}ms` }}>
                <a
                  href={link.href}
                  onClick={close}
                  tabIndex={open ? 0 : -1}
                  className="block py-3 font-serif text-4xl text-espresso-700 transition-colors duration-300 hover:text-champagne-500"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#appointment"
            onClick={close}
            tabIndex={open ? 0 : -1}
            className="btn-primary mt-10 self-start"
          >
            Book an Appointment
          </a>
        </nav>
      </div>
    </header>
  );
}
