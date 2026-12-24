import type { ProjectGlyphName } from "../content/profile";

const PATHS: Record<ProjectGlyphName, string> = {
  player: "M4 6h40v26H4zM20 13l10 6-10 6zM4 38h40M50 6h18v9H50zM50 19h18v9H50zM50 32h18v9H50z",
  tablet: "M8 4h56v38H8zM14 10h20v12H14zM38 10h20v5H38zM38 18h14M14 28l4 4 7-7M30 30h28M14 37h44",
  shield: "M36 3l18 6v13c0 11-8 18-18 22-10-4-18-11-18-22V9zM22 23h8l4-9 5 17 4-8h7",
  call: "M4 5h30v17H4zM38 5h30v17H38zM4 26h30v17H4zM38 26h30v17H38zM19 10a3 3 0 100 6 3 3 0 000-6M53 10a3 3 0 100 6 3 3 0 000-6M19 31a3 3 0 100 6 3 3 0 000-6M53 31a3 3 0 100 6 3 3 0 000-6",
};

export function ProjectGlyph({ name }: { name: ProjectGlyphName }) {
  return (
    <svg
      viewBox="0 0 72 46"
      aria-hidden="true"
      className="md:max-lg:hidden w-[72px] h-[46px] shrink-0 text-terminal-green"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
