import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import SurfaceCard from '../components/ui/SurfaceCard';
import BulletList from '../components/ui/BulletList';

export default function CareerSupportSection({ content }) {
  const pillars = content?.pillars ?? [];
  return (
    <section id="career-support" className="py-12 sm:py-16 lg:py-20">
      <SectionHeading eyebrow={content.eyebrow} title={content.title} className="mb-6 sm:mb-8" />

      <Container>
        <div className="grid gap-5 lg:grid-cols-2">
          {pillars.map((pillar) => (
            <SurfaceCard
              key={pillar.title}
              className="border-[#eadfcf] bg-[linear-gradient(180deg,#ffffff_0%,#fffdf9_100%)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-soft"
            >
              <h3 className="text-xl font-semibold tracking-tight text-slate-950">{pillar.title}</h3>
              <BulletList items={pillar.items} className="mt-4" itemClassName="text-slate-700" />
            </SurfaceCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
