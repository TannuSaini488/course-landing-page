import { ArrowRight } from 'lucide-react';
import Container from '../components/ui/Container';
import PrimaryButton from '../components/ui/PrimaryButton';
import SurfaceCard from '../components/ui/SurfaceCard';

export default function FinalCtaSection({ content }) {
  const enrollHref = 'https://www.lawctopuslawschool.com/courses/cdn6-months/';
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SurfaceCard className="relative overflow-hidden border border-[#eadfcf] bg-[linear-gradient(180deg,#ffffff_0%,#fffdf9_100%)]">
          <div className="absolute inset-x-0 top-0 h-1 bg-cta" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(217,119,6,0.08),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(15,23,42,0.04),_transparent_26%)]" />

          <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cta">
              {content.eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
              {content.title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              {content.description}
            </p>

            <p className="mt-6 max-w-xl text-sm leading-6 text-slate-500">
              A live, expert-led program with contract drafting, freelancing, and career support in one place.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
              <PrimaryButton as="a" href={enrollHref}>
                {content.buttonLabel}
                <ArrowRight className="ml-2 h-4 w-4" />
              </PrimaryButton>
            </div>
          </div>
        </SurfaceCard>
      </Container>
    </section>
  );
}
