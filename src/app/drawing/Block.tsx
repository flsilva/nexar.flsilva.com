import { pt, shape } from "./iso";
import "./block.css";

interface BlockProps {
  u: number;
  v?: number;
  z?: number;
  /** Size along u. */
  w: number;
  /** Size along v. */
  d: number;
  /** Height. */
  h: number;
  className?: string;
}

/** A box in isometric projection. Only its three visible faces are drawn. */
export const Block = ({
  u,
  v = 0,
  z = 0,
  w,
  d,
  h,
  className = "",
}: BlockProps) => (
  <g className={`box ${className}`}>
    <path
      className="face-left"
      d={shape(
        pt(u, v + d, z + h),
        pt(u + w, v + d, z + h),
        pt(u + w, v + d, z),
        pt(u, v + d, z)
      )}
    />
    <path
      className="face-right"
      d={shape(
        pt(u + w, v, z + h),
        pt(u + w, v + d, z + h),
        pt(u + w, v + d, z),
        pt(u + w, v, z)
      )}
    />
    <path
      className="face-top"
      d={shape(
        pt(u, v, z + h),
        pt(u + w, v, z + h),
        pt(u + w, v + d, z + h),
        pt(u, v + d, z + h)
      )}
    />
  </g>
);
