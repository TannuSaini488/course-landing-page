import { motion } from 'framer-motion';
import Container from '../components/ui/Container';
import SurfaceCard from '../components/ui/SurfaceCard';

export default function TrustStrip({ content }) {
  const stats = content?.stats ?? [];
  return (
    <section id="trust" className="py-6 sm:py-8">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <SurfaceCard className="py-7 sm:px-8">
            <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cta">
                  Social Proof
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
                {content?.heading}
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[1.25rem] border border-[#eadfcf] bg-[#fffaf2] px-4 py-4"
                  >
                    <p className="text-2xl font-semibold text-slate-950 sm:text-[1.75rem]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-600">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </SurfaceCard>
        </motion.div>
      </Container>
    </section>
  );
}
