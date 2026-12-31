import Image from "next/image";

/*
 * This component fixes the following issue:
 * https://github.com/vercel/next.js/issues/58888
 */

// @ts-ignore
export const ImageWrapper = (props) => (
  <span className="figure">
    {/* eslint-disable-next-line jsx-a11y/alt-text */}
    <Image {...props} />
  </span>
);
