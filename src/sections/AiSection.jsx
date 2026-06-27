import { motion } from 'framer-motion';
import { BrainCircuit, ShieldCheck, Sparkles, ChevronDown } from 'lucide-react';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import SurfaceCard from '../components/ui/SurfaceCard';
import BulletList from '../components/ui/BulletList';

function MiniValueCard({ icon: Icon, title, description }) {
  return (
    <div className="rounded-[1.25rem] border border-[#eadfcf] bg-white px-4 py-4 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#fff6e8] text-cta">
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-950">{title}</p>
          <p className="mt-1 text-xs leading-6 text-slate-500">{description}</p>
        </div>
      </div>
    </div>
  );
}

function SummaryChip({ item, index }) {
  return (
    <div className="flex items-start gap-3 rounded-[1rem] border border-[#eadfcf] bg-[#fffaf2] px-4 py-3">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cta/10 text-[10px] font-semibold text-cta">
        {String(index + 1).padStart(2, '0')}
      </span>
      <p className="text-xs leading-5 text-slate-600">{item}</p>
    </div>
  );
}

function AccordionRow({ section, index, defaultOpen = false }) {
  return (
    <details
      className="group rounded-[1.25rem] border border-[#eadfcf] bg-white px-5 py-4 shadow-[0_10px_30px_rgba(15,23,42,0.04)]"
      open={defaultOpen}
    >
      <summary className="list-none">
        <div className="flex cursor-pointer items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="inline-flex items-center rounded-full border border-[#eadfcf] bg-[#fffaf2] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              0{index + 1}
            </div>
            <h3 className="mt-3 text-sm font-semibold leading-6 text-slate-950 sm:text-base">
              {section.title}
            </h3>
          </div>
          <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180" />
        </div>
      </summary>

      <div className="mt-4 border-t border-[#f1e7d9] pt-4">
        <BulletList
          items={section.items}
          className="space-y-2.5"
          itemClassName="text-slate-700 text-[0.95rem] leading-6"
          markerClassName="bg-slate-400"
        />
      </div>
    </details>
  );
}

export default function AiSection({ content }) {
  const paragraphs = content?.paragraphs ?? [];
  const sections = content?.sections ?? [];
  const summary = content?.summary ?? [];

  return (
    <section id="ai" className="relative py-12 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <div className="pointer-events-none absolute right-0 top-8 h-72 w-72 rounded-full bg-cta/10 blur-3xl" />
      <div className="pointer-events-none absolute left-0 bottom-0 h-72 w-72 rounded-full bg-slate-900/5 blur-3xl" />

      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        className="mb-6 sm:mb-8"
      />

      <Container>
        <div className="grid gap-6 xl:grid-cols-[0.96fr_1.04fr] xl:items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.45 }}
            className="h-full"
          >
            <SurfaceCard className="relative h-full overflow-hidden border-[#eadfcf] bg-[linear-gradient(180deg,#ffffff_0%,#fffdf9_100%)] p-6 sm:p-8">
              <div className="absolute inset-x-0 top-0 h-1 bg-cta" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(217,119,6,0.08),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(15,23,42,0.03),_transparent_34%)]" />

              <div className="relative flex h-full flex-col">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cta/10 text-cta">
                    <BrainCircuit className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cta">
                      AI Foundations
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Responsible, practical, career-focused
                    </p>
                  </div>
                </div>

                <div className="mt-7 space-y-4">
                  {paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="max-w-xl text-base leading-8 text-slate-600 sm:text-[1.02rem] sm:leading-[2rem]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <MiniValueCard
                    icon={Sparkles}
                    title="Practical exposure"
                    description="Applied to legal work, not hype"
                  />
                  <MiniValueCard
                    icon={ShieldCheck}
                    title="Responsible usage"
                    description="Clear boundaries for ethical practice"
                  />
                </div>

                <div className="mt-6 rounded-[1.5rem] border border-[#eadfcf] bg-white px-5 py-4 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cta">
                    Why it matters
                  </p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    AI is presented as a practical skill layer for legal work, while keeping ethics and judgment central.
                  </p>
                </div>

                <div className="mt-6 grid gap-2 sm:grid-cols-2">
                  {summary.map((item, index) => (
                    <SummaryChip key={item} item={item} index={index} />
                  ))}
                </div>
              </div>
            </SurfaceCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.45 }}
            className="h-full"
          >
            <SurfaceCard className="relative h-full overflow-hidden border-[#eadfcf] bg-[linear-gradient(180deg,#ffffff_0%,#fffaf2_100%)] p-6 sm:p-8">
              <div className="absolute inset-x-0 top-0 h-1 bg-cta" />

              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cta">
                    What this section covers
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
                    AI readiness across the course journey
                  </h3>
                </div>
                <div className="hidden rounded-full border border-[#eadfcf] bg-white px-3 py-1 text-xs font-medium text-slate-500 sm:block">
                  Legal-tech stack
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {sections.map((section, index) => (
                  <AccordionRow
                    key={section.title}
                    section={section}
                    index={index}
                    defaultOpen={index === 0}
                  />
                ))}
              </div>
            </SurfaceCard>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
