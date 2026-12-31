import { ChildrenProps } from "../ChildrenProps";

/* A revision cloud: how a drawing says "look at this part". */
export const InfoBox = ({ children }: ChildrenProps) => (
  <aside className="info-box">{children}</aside>
);
