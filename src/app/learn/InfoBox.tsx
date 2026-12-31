import { ChildrenProps } from "../ChildrenProps";
import { Leaf } from "../landing/pasta";

export const InfoBox = ({ children }: ChildrenProps) => (
  <aside className="info-box" aria-label="Note">
    <svg viewBox="-14 -38 100 60" aria-hidden="true">
      <Leaf />
    </svg>
    {children}
  </aside>
);
