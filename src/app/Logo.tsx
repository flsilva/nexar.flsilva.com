/*
 * A cube in isometric projection, pulled apart into three layers. The middle
 * one is the N. Coloured by --logo-* in globals.css.
 */
export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="2rem"
    height="2rem"
    viewBox="0 0 32 32"
    aria-hidden="true"
    focusable="false"
    {...props}
  >
    <path
      fill="var(--logo-top)"
      d="M6.39 5.55 16 0l6.8 3.93v11.1Z"
    />
    <path
      fill="var(--logo-n)"
      d="M2.14 8l2.6-1.5L24.4 17.85v-13L29.86 8v16l-2.6 1.5L7.6 14.15v13L2.14 24Z"
    />
    <path
      fill="var(--logo-bottom)"
      d="M25.61 26.45 16 32l-6.8-3.93v-11.1Z"
    />
  </svg>
);
