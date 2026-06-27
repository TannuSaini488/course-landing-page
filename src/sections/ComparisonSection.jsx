import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import SurfaceCard from '../components/ui/SurfaceCard';

export default function ComparisonSection({ content }) {
  const rows = content?.rows ?? [];
  return (
    <section id="comparison" className="py-12 sm:py-16 lg:py-20">
      <SectionHeading eyebrow={content.eyebrow} title={content.title} className="mb-6 sm:mb-8" />

      <Container>
        <SurfaceCard className="overflow-hidden border-[#eadfcf] p-0">
          <div className="grid grid-cols-[1.1fr_1fr_1fr] border-b border-[#eadfcf] bg-[#fffaf2] px-6 py-4 text-sm font-semibold text-slate-700">
            <div>Criteria</div>
            <div>{content.leftLabel}</div>
            <div>{content.rightLabel}</div>
          </div>
          <div className="divide-y divide-[#f0e8dc]">
            {rows.map((row) => (
              <div key={row.label} className="grid grid-cols-[1.1fr_1fr_1fr] gap-4 px-6 py-5">
                <div className="text-sm font-semibold uppercase tracking-[0.14em] text-cta">
                  {row.label}
                </div>
                <div className="text-sm leading-7 text-slate-700">{row.left}</div>
                <div className="text-sm leading-7 text-slate-700">{row.right}</div>
              </div>
            ))}
          </div>
        </SurfaceCard>
      </Container>
    </section>
  );
}
