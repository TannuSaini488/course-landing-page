export default function SurfaceCard({
  as: Component = 'div',
  tone = 'light',
  className = '',
  children,
  ...props
}) {
  const toneClass =
    tone === 'dark'
      ? 'border-slate-900 bg-slate-950 text-white shadow-soft'
      : 'border-[#ece4d7] bg-white text-slate-950 shadow-[0_16px_45px_rgba(15,23,42,0.05)]';

  return (
    <Component
      className={`rounded-[1.5rem] border p-5 sm:p-7 ${toneClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}
