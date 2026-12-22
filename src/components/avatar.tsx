import { Blossom } from "./blossom";

export function Avatar() {
  return (
    <div aria-hidden="true" className="avatar-ring relative size-[84px] shrink-0 rounded-full p-[2px] sm:size-[112px]">
      <div className="grid size-full place-items-center rounded-full bg-card">
        <svg viewBox="-40 -40 80 80" className="size-[68%] overflow-visible">
          <g transform="scale(1.35)">
            <Blossom />
          </g>
        </svg>
      </div>
    </div>
  );
}
