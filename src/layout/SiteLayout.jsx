export default function SiteLayout({ children }) {
  return (
    <div className="min-h-screen bg-background text-text antialiased">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(217,119,6,0.08),_transparent_24%),radial-gradient(circle_at_15%_20%,_rgba(15,23,42,0.04),_transparent_20%),radial-gradient(circle_at_85%_10%,_rgba(15,23,42,0.03),_transparent_18%),linear-gradient(to_bottom,_#fcfbf7,_#f8f6f0)]" />
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[linear-gradient(to_right,rgba(15,23,42,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.025)_1px,transparent_1px)] bg-[size:84px_84px]" />
      {children}
    </div>
  );
}
