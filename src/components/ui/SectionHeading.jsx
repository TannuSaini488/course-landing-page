import Container from './Container';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <Container className={className}>
      <div className={`flex max-w-3xl flex-col gap-3 sm:gap-4 ${alignClass}`}>
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cta">
            {eyebrow}
          </p>
        ) : null}
        {title ? (
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {title}
          </h2>
        ) : null}
        {description ? (
          <p className="text-base leading-7 text-slate-600 sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </Container>
  );
}
