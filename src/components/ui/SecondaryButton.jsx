export default function SecondaryButton({ as: Component = 'button', className = '', children, ...props }) {
  return (
    <Component
      className={`inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#e3d5b8] hover:bg-[#fffaf1] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}
