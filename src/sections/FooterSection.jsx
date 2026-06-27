import Container from '../components/ui/Container';

export default function FooterSection({ content }) {
  return (
    <footer className="border-t border-[#eadfcf] bg-white py-10">
      <Container className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-4">
          <a href="#hero" className="inline-flex items-center">
            <img
              src="https://res.cloudinary.com/drgqsqxtx/image/upload/v1782561740/brandImage_eg0h1v.webp"
              alt="Lawctopus Law School"
              className="block h-8 w-auto object-contain sm:h-9"
              width="240"
              height="80"
            />
            <span className="sr-only">Lawctopus Law School</span>
          </a>

          <div className="space-y-2 text-sm text-slate-600">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cta">Contact</p>
            <p>
              Email: <a className="font-medium text-slate-950" href={`mailto:${content.email}`}>{content.email}</a>
            </p>
            <p>
              Website: <a className="font-medium text-slate-950" href={`https://${content.website}`}>{content.website}</a>
            </p>
          </div>
        </div>
        <p className="text-sm text-slate-500">{content.copyright}</p>
      </Container>
    </footer>
  );
}
