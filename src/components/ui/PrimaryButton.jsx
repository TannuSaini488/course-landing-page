export default function PrimaryButton({ as: Component = 'button', className = '', children, ...props }) {
  return (
    <Component
      className={`inline-flex items-center justify-center rounded-full bg-cta px-4 py-2.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(217,119,6,0.18)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#c96d05] focus:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 focus-visible:ring-offset-background ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  );
}
