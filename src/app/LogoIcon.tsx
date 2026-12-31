import { RAVIOLI_PATH } from "./ravioli-path";

/** The Nexar mark: a raviolo (one tidy module) stamped with a noodle N. */
export const LogoIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    width="2.5rem"
    height="2.5rem"
    aria-hidden="true"
    {...props}
  >
    <path fill="#cf2a14" d={RAVIOLI_PATH} />
    <path
      fill="none"
      stroke="#ffe9a8"
      strokeWidth="10.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M20 46V18L44 46V18"
    />
  </svg>
);
