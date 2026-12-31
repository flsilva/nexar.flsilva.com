import Image from "next/image";

/*
 * This component fixes the following issue:
 * https://github.com/vercel/next.js/issues/58888
 */

export const ImageWrapper = (props: React.ComponentProps<typeof Image>) => (
  <span className="docs-diagram">
    {/* eslint-disable-next-line jsx-a11y/alt-text */}
    <Image {...props} />
  </span>
);
