import { ChildrenProps } from "../ChildrenProps";

export const InfoBox = ({ children }: ChildrenProps) => (
  <aside aria-label="Note" className="note">
    <p className="note-label" aria-hidden="true">
      Note
    </p>
    <div>{children}</div>
  </aside>
);
