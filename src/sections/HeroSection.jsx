import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import Container from '../components/ui/Container';
import Badge from '../components/ui/Badge';
import PrimaryButton from '../components/ui/PrimaryButton';
import SecondaryButton from '../components/ui/SecondaryButton';
import HeroIllustration from '../components/ui/HeroIllustration';

export default function HeroSection({ content }) {
  const heading = content?.heading ?? [];
  const stats = content?.stats ?? [];
  const enrollHref = 'https://www.lawctopuslawschool.com/courses/cdn6-months/';

  return (
    <section id="hero" className="relative overflow-hidden pt-8 pb-16 sm:pt-10 sm:pb-18 lg:pt-12 lg:pb-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <div className="pointer-events-none absolute left-1/2 top-8 h-72 w-72 -translate-x-1/2 rounded-full bg-cta/10 blur-3xl" />

      <Container className="relative">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-[0.96fr_1.04fr] md:gap-8 lg:gap-12">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <Badge>{content?.badge}</Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.04] tracking-tight text-slate-950 sm:text-5xl md:text-6xl lg:text-[4.5rem]"
            >
              {heading.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl"
            >
              {content?.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:justify-start"
            >
              <PrimaryButton as="a" href={enrollHref} className="group">
                {content?.primaryCta}
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </PrimaryButton>
              <SecondaryButton as="a" href="#curriculum">
                {content?.secondaryCta}
              </SecondaryButton>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-10 grid w-full gap-3 sm:grid-cols-2"
            >
              {stats.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-white/90 px-4 py-3 text-sm font-medium text-slate-700 shadow-sm backdrop-blur"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-slate-700" />
                  {item}
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mx-auto w-full max-w-[44rem] md:mt-0"
          >
            <HeroIllustration />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
