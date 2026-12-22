import { TechIcon, techColor } from "./tech-icon";

export function ToolChips({ tools, small = false }: { tools: string[]; small?: boolean }) {
  return (
    <ul className={`flex flex-wrap ${small ? "gap-2" : "gap-2.5"}`}>
      {tools.map((tool) => (
        <li
          key={tool}
          className={`tech-pill ${small ? "gap-2 px-3 py-1.5 text-sm" : "gap-2.5 px-4 py-2 text-[15px] sm:text-base"}`}
          style={{ "--brand": techColor(tool) } as React.CSSProperties}
        >
          <TechIcon name={tool} className={small ? "size-4" : "size-5"} />
          {tool}
        </li>
      ))}
    </ul>
  );
}
