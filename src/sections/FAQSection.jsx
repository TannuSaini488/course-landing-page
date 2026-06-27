import { ChevronDown } from 'lucide-react';
import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';

export default function FAQSection({ content }) {
  const items = content?.items ?? [];
  return (
    <section id="faq" className="py-12 sm:py-16 lg:py-20">
      <SectionHeading
        eyebrow={content?.eyebrow}
        title={content?.title}
        className="mb-6 sm:mb-8"
      />

      <Container>
        <div className="mx-auto max-w-3xl space-y-4">
          {items.map((item) => (
            <details
              key={item.question}
              className="group rounded-[1.5rem] border border-[#eadfcf] bg-white p-6 shadow-sm"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-semibold text-slate-950">
                {item.question}
                <ChevronDown className="h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="mt-4 text-sm leading-7 text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
