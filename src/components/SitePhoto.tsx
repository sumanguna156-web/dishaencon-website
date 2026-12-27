import type { ProjectItem } from '../data/brochureData';

export function SitePhoto({ project, className = '' }: { project: ProjectItem; className?: string }) {
  return (
    <figure className={`relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900 ${className}`}>
      <img src={project.image} alt={project.caption} className="h-full w-full object-cover" />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-6 pt-16 pb-5">
        <p className="font-mono-tech text-[11px] text-amber-300 uppercase">{project.category}</p>
        <p className="font-display text-lg font-semibold text-white">{project.title}</p>
      </figcaption>
    </figure>
  );
}
