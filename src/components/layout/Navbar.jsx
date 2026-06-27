import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Container from '../ui/Container';
import PrimaryButton from '../ui/PrimaryButton';
import SecondaryButton from '../ui/SecondaryButton';

export default function Navbar({ links = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const enrollHref = 'https://www.lawctopuslawschool.com/courses/cdn6-months/';

  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#eadfcf]/80 bg-background/85 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-3">
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-950"
        >
          <img
            src="https://res.cloudinary.com/drgqsqxtx/image/upload/v1782561740/brandImage_eg0h1v.webp"
            alt="Lawctopus Law School"
            className="block h-6 w-auto max-w-[140px] object-contain sm:h-8 sm:max-w-none"
            width="240"
            height="80"
          />
          <span className="sr-only">Lawctopus Law School</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link?.href ?? link?.label}
              href={link.href}
              className="text-[0.925rem] font-medium text-slate-600 transition-colors hover:text-slate-950 focus:outline-none focus-visible:text-slate-950"
            >
              {link?.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 sm:flex">
          <SecondaryButton as="a" href="#curriculum">
            View Curriculum
          </SecondaryButton>
          <PrimaryButton as="a" href={enrollHref}>
            Enroll Now
          </PrimaryButton>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#eadfcf] bg-white text-slate-950 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 lg:hidden"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      <AnimatePresence>
        {isOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation overlay"
              className="fixed inset-0 z-40 cursor-default bg-slate-950/30 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="fixed inset-x-4 top-20 z-50 rounded-[1.5rem] border border-[#eadfcf] bg-white p-5 shadow-soft lg:hidden"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <nav className="grid gap-2" aria-label="Mobile primary">
                {links.map((link) => (
                  <a
                    key={link?.href ?? link?.label}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950"
                  >
                    {link?.label}
                  </a>
                ))}
              </nav>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <SecondaryButton as="a" href="#curriculum" onClick={() => setIsOpen(false)}>
                  View Curriculum
                </SecondaryButton>
                <PrimaryButton as="a" href={enrollHref} onClick={() => setIsOpen(false)}>
                  Enroll Now
                </PrimaryButton>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
