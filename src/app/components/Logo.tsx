/*
 * The Nexar mark: an N built from modules on a 16-unit grid. Two pillars, tied
 * together by three layers stepping from one to the other. Every module is 4
 * units and every gap 2, so it stays pixel-perfect at any multiple of 8px.
 *
 * The same drawing lives in design/logo.svg and src/app/icon.svg.
 */
export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 16 16"
    aria-hidden="true"
    {...props}
  >
    <path className="fill-current" d="M0 0h4v16H0zM12 0h4v16h-4z" />
    <path className="fill-signal" d="M4 0h4v4H4zM6 6h4v4H6zM8 12h4v4H8z" />
  </svg>
);
