import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import SurfaceCard from '../components/ui/SurfaceCard';
import BulletList from '../components/ui/BulletList';

export default function GuaranteeSection({ content }) {
  const eligibility = content?.eligibility ?? [];
  const steps = content?.steps ?? [];
  return (
    <section id="guarantee" className="py-12 sm:py-16 lg:py-20">
      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        className="mb-6 sm:mb-8"
      />

      <Container>
        <div className="grid gap-6 lg:grid-cols-2">
          <SurfaceCard>
            <p className="text-base leading-8 text-slate-600">{content.description}</p>
            <p className="mt-5 text-base leading-8 text-slate-700">{content.promise}</p>
            <div className="mt-8 space-y-4">
              {eligibility.map((item) => (
                <div key={item} className="rounded-[1.25rem] border border-[#eadfcf] bg-[#fffaf2] px-5 py-4">
                  <p className="text-sm leading-7 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard>
            <h3 className="text-2xl font-semibold tracking-tight text-slate-950">How to Claim Your Refund</h3>
            <div className="mt-6 space-y-4">
              {steps.map((step, index) => (
                <div key={step} className="flex gap-4 rounded-[1.25rem] border border-[#eadfcf] bg-[#fffaf2] px-5 py-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cta/10 text-sm font-semibold text-cta">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-7 text-slate-700">{step}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-sm leading-7 text-slate-600">{content.closing}</p>
          </SurfaceCard>
        </div>
      </Container>
    </section>
  );
}
