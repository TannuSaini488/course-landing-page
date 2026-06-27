import Container from '../components/ui/Container';
import SectionHeading from '../components/ui/SectionHeading';
import SurfaceCard from '../components/ui/SurfaceCard';

const facultyImages = {
  'Shashank Sardesai': "https://res.cloudinary.com/drgqsqxtx/image/upload/v1782561130/Shashank-Sardesai_xoz7ya.webp",
  'Akanksha Mishra': "https://res.cloudinary.com/drgqsqxtx/image/upload/v1782560996/Akanksha-Mishra_ze16uv.webp",
  'Pranjal Doshi': "https://res.cloudinary.com/drgqsqxtx/image/upload/v1782561165/Pranjal-Doshi_klv9sk.webp",
  'Arunima Jha': "https://res.cloudinary.com/drgqsqxtx/image/upload/v1782561165/Pranjal-Doshi_klv9sk.webp",
  'Adv. Jaibatruka Mohanta': "https://res.cloudinary.com/drgqsqxtx/image/upload/v1782561219/Jai_atqksc.webp",
  'H. B Keshava': "https://res.cloudinary.com/drgqsqxtx/image/upload/v1782561244/H.-B-Keshava_jocm2t.webp",
  'Mr. Gourav Mohanty': "https://res.cloudinary.com/drgqsqxtx/image/upload/v1782561285/Gourav-1_nxnfrt.webp",
  'Saloni Sahu': "https://res.cloudinary.com/drgqsqxtx/image/upload/v1782561294/ChatGPT-Image-Dec-9-2025-06_38_36-PM_tzr5t8.webp",
  'Anup Menon V': "https://res.cloudinary.com/drgqsqxtx/image/upload/v1782561323/Anup-Menon-V_tulfxq.webp",
  'Tanuj Kalia': "https://res.cloudinary.com/drgqsqxtx/image/upload/v1782561350/Tanuj_lmm5jy.webp",
  'Mr. Tanuj Kalia': "https://res.cloudinary.com/drgqsqxtx/image/upload/v1782561383/Tanuj-Kalia_bszxxf.webp",
  'Mr. Bhumesh Verma': "https://res.cloudinary.com/drgqsqxtx/image/upload/v1782561405/Bhumesh-Varma_Faculty_0017_Group-4_g1adms.webp",
  'Shayonee Dasgupta': "https://res.cloudinary.com/drgqsqxtx/image/upload/v1782561417/Shayonee-Dasgupta_Faculty_0012_Group-9_mahnci.webp",
  'Debanshu Khettry': "https://res.cloudinary.com/drgqsqxtx/image/upload/v1782561446/Debanshu-Khettry-Faculty_0015_Group-6_hlhwp7.webp",
};

function FacultyPortrait({ member }) {
  const image = facultyImages[member.name];

  return (
    <div className="overflow-hidden rounded-[1.25rem] bg-[#fff6e8]">
      <div className="aspect-[4/5]">
        {image ? (
          <img
            src={image}
            alt={member.name}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-cta">
            {member.name
              .split(' ')
              .map((part) => part[0])
              .slice(0, 2)
              .join('')}
          </div>
        )}
      </div>
    </div>
  );
}

function FacultyMeta({ member }) {
  return (
    <>
      <h3 className="text-xl font-semibold tracking-tight text-slate-950">{member.name}</h3>
      <p className="mt-2 text-sm font-medium text-slate-700">{member.title}</p>
      <p className="mt-4 text-sm leading-7 text-slate-600">{member.description}</p>
    </>
  );
}

function FacultyCard({ member }) {
  return (
    <SurfaceCard className="group relative flex h-full flex-col overflow-hidden border-[#eadfcf] bg-[linear-gradient(180deg,#ffffff_0%,#fffdf9_100%)] transition-transform duration-200 hover:-translate-y-1 hover:shadow-soft">
      <div className="absolute inset-x-0 top-0 h-1 bg-cta" />
      <FacultyPortrait member={member} />
      <div className="flex flex-1 flex-col pt-5">
        <FacultyMeta member={member} />
      </div>
    </SurfaceCard>
  );
}

export default function FacultySection({ content }) {
  const members = content?.members ?? [];

  return (
    <section id="faculty" className="relative py-12 sm:py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <div className="pointer-events-none absolute left-0 top-10 h-64 w-64 rounded-full bg-cta/10 blur-3xl" />

      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.title}
        className="mb-6 sm:mb-8"
      />

      <Container>
        <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SurfaceCard className="border-[#eadfcf] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Profiles
            </p>
            <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
              {members.length}
            </p>
          </SurfaceCard>
          <SurfaceCard className="border-[#eadfcf] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Format
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Portrait-led faculty and mentor cards
            </p>
          </SurfaceCard>
          <SurfaceCard className="border-[#eadfcf] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Layout
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Uniform portrait cards with balanced spacing
            </p>
          </SurfaceCard>
          <SurfaceCard className="border-[#eadfcf] bg-white p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Reading
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-700">
              Detailed bios remain unchanged
            </p>
          </SurfaceCard>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {members.map((member) => (
            <FacultyCard key={member.name} member={member} />
          ))}
        </div>
      </Container>
    </section>
  );
}
