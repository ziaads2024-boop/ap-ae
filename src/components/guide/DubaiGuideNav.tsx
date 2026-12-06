export function DubaiGuideNav({ sections }: { sections: { id: string; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="mt-6 rounded-2xl border border-black/10 bg-white p-2">
      <ul className="flex flex-wrap gap-1">
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className="inline-flex min-h-11 items-center rounded-xl px-3.5 text-sm font-semibold text-ink hover:bg-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
