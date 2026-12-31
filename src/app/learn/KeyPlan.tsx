import { Block } from "../drawing/Block";

const LAYERS = ["domain", "data", "ui"];

/**
 * On a set of drawings, the key plan shows which part of the building a sheet
 * is about. Here: which layer, or that it is about modules.
 */
export const KeyPlan = () => (
  <svg
    className="key-plan"
    viewBox="-82 -63 197 176"
    aria-hidden="true"
    focusable="false"
  >
    {LAYERS.map((layer, i) => (
      <g key={layer} className={`plan-${layer}`}>
        {[0, 1, 2].map((m) => (
          <Block
            key={m}
            className={m === 1 ? "plan-module" : undefined}
            u={m * 44}
            z={i * 22}
            w={40}
            d={90}
            h={15}
          />
        ))}
      </g>
    ))}
  </svg>
);
