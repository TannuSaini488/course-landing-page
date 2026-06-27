import { Check } from 'lucide-react';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import SurfaceCard from '../components/ui/SurfaceCard';

export default function ContentSection({ content, gridCols = 2, id }) {
  const paragraphs = content?.paragraphs ?? [];
  const items = content?.items ?? [];
  const scheduleParts = content?.scheduleNote?.split('click here') ?? [];
  const gridClass =
    gridCols === 3
      ? 'lg:grid-cols-3'
      : gridCols === 4
        ? 'lg:grid-cols-4'
      : 'lg:grid-cols-2';

  if (id === 'overview') {
    const leftParagraphs = paragraphs.slice(0, 3);
    const rightParagraphs = paragraphs.slice(3);

    return (
      <section id={id} className="py-12 sm:py-16 lg:py-20">
        <SectionHeading
          eyebrow={content.eyebrow}
          title={content.title}
          className="mb-6 sm:mb-8"
        />

        <Container>
          <SurfaceCard className="relative overflow-hidden border-[#eadfcf] bg-[linear-gradient(180deg,#ffffff_0%,#fffdf9_100%)]">
            <div className="absolute inset-x-0 top-0 h-1 bg-cta" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(217,119,6,0.07),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(15,23,42,0.03),_transparent_30%)]" />

            <div className="relative grid gap-6 lg:grid-cols-2">
              <div className="space-y-4">
                <div className="rounded-[1.35rem] border border-[#eadfcf] bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]">
                  <p className="text-xs font-semibold uppercase tracking-[0.26em] text-cta">
                    About the Course
                  </p>
                  <div className="mt-4 space-y-4">
                    {leftParagraphs.map((paragraph, index) => (
                      <div key={paragraph} className="flex gap-4">
                        <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#fff6e8] text-xs font-semibold text-cta">
                          {index + 1}
                        </div>
                        <p className="text-base leading-8 text-slate-700">
                          {paragraph}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-[1.35rem] border border-[#eadfcf] bg-[#fffaf2] p-6">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-700">
                    Schedule Draft
                  </p>
                  {content?.scheduleNote && content?.scheduleHref ? (
                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {scheduleParts[0]}
                      <a
                        href={content.scheduleHref}
                        target="_blank"
                        rel="noreferrer"
                        className="font-semibold text-cta underline decoration-cta/30 underline-offset-4 transition-colors hover:text-[#c96d05]"
                      >
                        click here
                      </a>
                      {scheduleParts[1]}
                    </p>
                  ) : null}
                </div>

                <div className="space-y-4">
                  {rightParagraphs.map((paragraph, index) => (
                    <div
                      key={paragraph}
                      className="flex gap-4 rounded-[1.35rem] border border-[#eadfcf] bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.04)]"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#fff6e8] text-sm font-semibold text-cta">
                        0{index + 4}
                      </div>
                      <p className="text-base leading-8 text-slate-600">
                        {paragraph}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SurfaceCard>
        </Container>
      </section>
    );
  }

  return (
    <section id={id} className="py-12 sm:py-16 lg:py-20">
      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        className="mb-6 sm:mb-8"
      />

      <Container>
        {paragraphs.length > 0 ? (
          <SurfaceCard className="max-w-4xl space-y-5 border-[#eadfcf] bg-[linear-gradient(180deg,#ffffff_0%,#fffdf9_100%)]">
            {paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base leading-8 text-slate-600 sm:text-lg">
                {paragraph}
              </p>
            ))}
            {content?.scheduleNote && content?.scheduleHref ? (
              <p className="text-base leading-8 text-slate-600 sm:text-lg">
                {scheduleParts[0]}
                <a
                  href={content.scheduleHref}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-cta underline decoration-cta/30 underline-offset-4 transition-colors hover:text-[#de6244]"
                >
                  click here
                </a>
                {scheduleParts[1]}
              </p>
            ) : null}
          </SurfaceCard>
        ) : null}

        {items.length > 0 ? (
          <div className={`grid gap-4 ${gridClass}`}>
            {items.map((item) => (
              <SurfaceCard
                key={item}
                className="flex h-full gap-3 border-[#eadfcf] bg-[#fffdf9] p-5 transition-transform duration-200 hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cta/10 text-cta">
                  <Check className="h-4 w-4" />
                </div>
                <p className="text-sm leading-7 text-slate-700 sm:text-base">{item}</p>
              </SurfaceCard>
            ))}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
