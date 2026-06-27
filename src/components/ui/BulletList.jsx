export default function BulletList({
  items = [],
  className = '',
  itemClassName = '',
  markerClassName = '',
}) {
  return (
    <ul className={`space-y-3 ${className}`.trim()}>
      {items.map((item) => (
        <li key={item} className={`flex gap-3 text-sm leading-7 sm:text-base ${itemClassName}`.trim()}>
          <span
            className={`mt-2 h-2 w-2 shrink-0 rounded-full bg-cta ${markerClassName}`.trim()}
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
