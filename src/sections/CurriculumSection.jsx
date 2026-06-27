import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import SurfaceCard from '../components/ui/SurfaceCard';

export default function CurriculumSection({ content }) {
  return (
    <section id="curriculum" className="py-12 sm:py-16 lg:py-20">
      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        className="mb-6 sm:mb-8"
      />

      <Container>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {content.months.map((month, index) => (
            <SurfaceCard
              key={month.month}
              className="relative overflow-hidden border-[#eadfcf] bg-[linear-gradient(180deg,#ffffff_0%,#fffdf9_100%)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-cta" />
              <div className="flex items-center justify-between gap-4">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cta">
                  {month.month}
                </p>
                <span className="rounded-full bg-[#fff6e8] px-3 py-1 text-xs font-medium text-cta">
                  {index + 1}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-slate-950">
                {month.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Structured learning with live sessions, recorded lectures, and practical resources.
              </p>
            </SurfaceCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
