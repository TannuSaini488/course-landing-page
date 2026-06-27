export default function Badge({ children, className = '', ...props }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-[#eadfcf] bg-[#fffaf2]/90 px-3 py-1 text-xs font-medium tracking-wide text-slate-900 shadow-sm backdrop-blur ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  );
}
