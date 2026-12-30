import type { CSSProperties } from "react";

interface LatticeDiamond {
  id: string;
  d: string;
  tone: "green" | "paper";
  delayMs: number;
}

const LATTICE_DIAMONDS: readonly LatticeDiamond[] = [
  {
    id: "inner-top",
    d: "M285.896 118.961L367.896 265.461L285.896 411.961L203.896 265.461L285.896 118.961Z",
    tone: "green",
    delayMs: 110,
  },
  {
    id: "inner-core",
    d: "M285.896 270.461L367.896 416.961L285.896 563.461L203.896 416.961L285.896 270.461Z",
    tone: "green",
    delayMs: 0,
  },
  {
    id: "inner-bottom",
    d: "M285.896 385.961L367.896 532.461L285.896 678.961L203.896 532.461L285.896 385.961Z",
    tone: "green",
    delayMs: 110,
  },
  {
    id: "inner-ul",
    d: "M185.896 192.961L267.896 339.461L185.896 485.961L103.896 339.461L185.896 192.961Z",
    tone: "green",
    delayMs: 180,
  },
  {
    id: "inner-ur",
    d: "M385.896 192.961L467.896 339.461L385.896 485.961L303.896 339.461L385.896 192.961Z",
    tone: "green",
    delayMs: 180,
  },
  {
    id: "inner-ll",
    d: "M185.896 308.461L267.896 454.961L185.896 601.461L103.896 454.961L185.896 308.461Z",
    tone: "green",
    delayMs: 240,
  },
  {
    id: "inner-lr",
    d: "M385.896 308.461L467.896 454.961L385.896 601.461L303.896 454.961L385.896 308.461Z",
    tone: "green",
    delayMs: 240,
  },
  {
    id: "outer-top",
    d: "M285.896 6.96119L367.896 153.461L285.896 299.961L203.896 153.461L285.896 6.96119Z",
    tone: "paper",
    delayMs: 300,
  },
  {
    id: "outer-bottom",
    d: "M285.896 536.961L367.896 683.461L285.896 829.961L203.896 683.461L285.896 536.961Z",
    tone: "paper",
    delayMs: 300,
  },
  {
    id: "outer-ul",
    d: "M185.896 43.9612L267.896 190.461L185.896 336.961L103.896 190.461L185.896 43.9612Z",
    tone: "paper",
    delayMs: 360,
  },
  {
    id: "outer-ur",
    d: "M385.896 43.9612L467.896 190.461L385.896 336.961L303.896 190.461L385.896 43.9612Z",
    tone: "paper",
    delayMs: 360,
  },
  {
    id: "outer-ll",
    d: "M185.896 460.461L267.896 606.961L185.896 753.461L103.896 606.961L185.896 460.461Z",
    tone: "paper",
    delayMs: 420,
  },
  {
    id: "outer-lr",
    d: "M385.896 460.461L467.896 606.961L385.896 753.461L303.896 606.961L385.896 460.461Z",
    tone: "paper",
    delayMs: 420,
  },
  {
    id: "flank-ul",
    d: "M85.8964 118.961L167.896 265.461L85.8964 411.961L3.89636 265.461L85.8964 118.961Z",
    tone: "paper",
    delayMs: 470,
  },
  {
    id: "flank-ur",
    d: "M485.896 118.961L567.896 265.461L485.896 411.961L403.896 265.461L485.896 118.961Z",
    tone: "paper",
    delayMs: 470,
  },
  {
    id: "flank-ml",
    d: "M85.8964 233.461L167.896 379.961L85.8964 526.461L3.89636 379.961L85.8964 233.461Z",
    tone: "paper",
    delayMs: 530,
  },
  {
    id: "flank-mr",
    d: "M485.896 233.461L567.896 379.961L485.896 526.461L403.896 379.961L485.896 233.461Z",
    tone: "paper",
    delayMs: 530,
  },
  {
    id: "flank-ll",
    d: "M85.8964 383.461L167.896 529.961L85.8964 676.461L3.89636 529.961L85.8964 383.461Z",
    tone: "paper",
    delayMs: 590,
  },
  {
    id: "flank-lr",
    d: "M485.896 383.461L567.896 529.961L485.896 676.461L403.896 529.961L485.896 383.461Z",
    tone: "paper",
    delayMs: 590,
  },
];

interface LatticeMarkProps {
  className?: string;
  animated?: boolean;
  label?: string;
}

export function LatticeMark({
  className,
  animated = false,
  label,
}: LatticeMarkProps) {
  return (
    <svg
      viewBox="0 0 572 837"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={
        animated
          ? `lattice-mark--animated ${className ?? ""}`.trim()
          : className
      }
    >
      {LATTICE_DIAMONDS.map((diamond) => (
        <path
          key={diamond.id}
          d={diamond.d}
          stroke={
            diamond.tone === "green"
              ? "var(--lattice-accent, #2EA854)"
              : "var(--lattice-ink, #EEF2E8)"
          }
          strokeWidth="6.8"
          strokeMiterlimit="10"
          pathLength={animated ? 1 : undefined}
          className={
            animated
              ? `lattice-path ${
                  diamond.tone === "green"
                    ? "lattice-path--green"
                    : "lattice-path--paper"
                }`
              : undefined
          }
          style={
            animated
              ? ({ "--lattice-delay": `${diamond.delayMs}ms` } as CSSProperties)
              : undefined
          }
        />
      ))}
    </svg>
  );
}
