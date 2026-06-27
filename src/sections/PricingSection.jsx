import { BadgeIndianRupee } from 'lucide-react';
import Container from '../components/ui/Container';
import PrimaryButton from '../components/ui/PrimaryButton';
import SectionHeading from '../components/ui/SectionHeading';
import SurfaceCard from '../components/ui/SurfaceCard';
import BulletList from '../components/ui/BulletList';

export default function PricingSection({ content }) {
  const benefits = content?.benefits ?? [];
  const valueCards = content?.valueCards ?? [];
  const enrollHref = 'https://www.lawctopuslawschool.com/courses/cdn6-months/';
  return (
    <section id="pricing" className="py-12 sm:py-16 lg:py-20">
      <SectionHeading
        eyebrow={content?.eyebrow}
        title={content?.title}
        className="mb-6 sm:mb-8"
      />

      <Container>
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SurfaceCard className="border border-[#eadfcf] bg-[linear-gradient(180deg,#ffffff_0%,#fffdf9_100%)]">
            <p className="text-sm font-medium text-slate-600">{content?.intro}</p>

            <div className="mt-8 flex items-end gap-4">
              <div>
                <p className="text-sm font-medium text-slate-500">Original Price</p>
                <p className="mt-2 text-2xl font-semibold text-slate-500 line-through">
                  {content?.originalPrice}
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cta">
                  Current Price
                </p>
                <p className="mt-2 text-4xl font-semibold text-slate-950 sm:text-5xl">
                  {content?.currentPrice}
                </p>
              </div>
            </div>

            <PrimaryButton as="a" href={enrollHref} className="mt-8">
              {content?.buttonLabel}
            </PrimaryButton>

            <BulletList
              items={benefits}
              className="mt-8"
              itemClassName="text-slate-700"
            />
          </SurfaceCard>

          <SurfaceCard>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cta/10 text-cta">
                <BadgeIndianRupee className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cta">
                  Value Snapshot
                </p>
                <p className="mt-1 text-lg font-semibold text-slate-950">
                  What you get with the 6-month course
                </p>
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {valueCards.map((item) => (
                <div key={item} className="rounded-[1.25rem] border border-[#eadfcf] bg-[#fffaf2] px-5 py-4">
                  <p className="text-sm font-semibold text-slate-900">{item}</p>
                </div>
              ))}
            </div>
          </SurfaceCard>
        </div>
      </Container>
    </section>
  );
}
