import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import SurfaceCard from '../components/ui/SurfaceCard';
import { ChevronDown } from 'lucide-react';

export default function TimelineSection({ content }) {
  const months = content?.months ?? [];

  return (
    <section id="timeline" className="py-12 sm:py-16 lg:py-20">
      <SectionHeading eyebrow={content.eyebrow} title={content.title} className="mb-6 sm:mb-8" />

      <Container>
        <div className="space-y-6">
          {months.map((month) => {
            const recordedLectures = month.recordedLectures ?? [];
            const liveSessions = month.liveSessions ?? [];
            const readingResources = month.readingResources ?? [];

            return (
              <SurfaceCard as="details" className="group overflow-hidden" open={month.month === 'Month 1'}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-700">
                      {month.month}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
                      {month.title}
                    </h3>
                  </div>
                  <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180" />
                </summary>

                <div className="mt-6 grid gap-6 lg:grid-cols-3">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Recorded Lectures
                    </p>
                    <ul className="mt-3 space-y-2">
                      {recordedLectures.map((item) => (
                        <li key={item} className="text-sm leading-7 text-slate-700">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Live Sessions
                    </p>
                    <ul className="mt-3 space-y-2">
                      {liveSessions.map((item) => (
                        <li key={item} className="text-sm leading-7 text-slate-700">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Reading Resources
                    </p>
                    <ul className="mt-3 space-y-2">
                      {readingResources.map((item) => (
                        <li key={item} className="text-sm leading-7 text-slate-700">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SurfaceCard>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
