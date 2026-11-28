import type { AnchorHTMLAttributes, ReactNode } from "react";

type ShinyButtonProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children"> & {
  children: ReactNode;
  href: string;
};

export function ShinyButton({ children, className = "", href, ...props }: ShinyButtonProps) {
  return (
    <a href={href} className={`shiny-cta ${className}`} {...props}>
      <span>{children}</span>
      <span className="shiny-cta__arrow" aria-hidden="true">↗</span>
    </a>
  );
}
