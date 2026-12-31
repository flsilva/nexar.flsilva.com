import Link from "next/link";

interface CtaBlockProps {
  href: string;
  label: string;
  className?: string;
}

/* The one solid block of signal colour on a page: always the way forward. */
export const CtaBlock = ({ href, label, className = "" }: CtaBlockProps) => (
  <Link
    href={href}
    className={`group flex justify-between bg-signal p-4 text-on-signal lg:p-5 ${className}`}
  >
    <span className="text-lead font-medium">{label}</span>
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="size-8 shrink-0 self-end transition-transform duration-200 ease-out group-hover:translate-x-2 motion-reduce:transition-none lg:size-10"
    >
      <path
        d="M0 16h29M17 4l12 12-12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  </Link>
);
