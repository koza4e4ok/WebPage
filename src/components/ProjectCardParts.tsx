export const PROJECT_BUTTON =
  "hacker-btn px-1 py-1 text-xs md:text-[10px] md:leading-normal glitch-hover flex items-center justify-center min-h-11 md:min-h-[30px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terminal-green focus-visible:ring-offset-1";

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

interface ProjectTitleBarProps {
  folder: "clients" | "personal";
  title: string;
  status: string;
}

export function ProjectTitleBar({ folder, title, status }: ProjectTitleBarProps) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 short:py-1.5 border-b border-terminal-green/20 bg-white dark:bg-[#050505] shrink-0">
      <span className="flex gap-1.5 shrink-0" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-terminal-green/80" />
      </span>
      <span className="font-mono text-[11px] text-gray-500 truncate">~/{folder}/{slugify(title)}</span>
      <span className="ml-auto shrink-0 font-mono text-[10px] uppercase tracking-widest text-terminal-green bg-terminal-green/10 border border-terminal-green/30 rounded px-1.5 py-0.5">
        {status}
      </span>
    </div>
  );
}

export function TechTags({ title, tech }: { title: string; tech: string[] }) {
  return (
    <div className="flex gap-1 flex-wrap mt-auto" aria-label={`${title} technologies`}>
      {tech.map((name) => (
        <span
          key={name}
          className="text-[11px] md:text-[10px] font-mono text-terminal-green bg-terminal-green/10 px-1.5 py-0.5 rounded border border-terminal-green/20 whitespace-nowrap"
        >
          {name}
        </span>
      ))}
    </div>
  );
}
