import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: "primary" | "ghost" | "ink" | "outline";
  compact?: boolean;
};

const variants = {
  primary: "border-accent bg-accent text-court hover:border-accent-hover hover:bg-accent-hover",
  ghost: "border-[#637086] bg-transparent text-paper hover:border-paper hover:bg-paper/10",
  ink: "border-court bg-court text-paper hover:bg-court-mid",
  outline: "border-court bg-transparent text-court hover:bg-court/10",
};

export function ButtonLink({ href, variant = "primary", compact = false, className = "", ...props }: Props) {
  const classes = `motion-button inline-block rounded-[3px] border-2 font-semibold no-underline transition-colors ${compact ? "px-3 py-2.5 text-[.9rem] desktop:px-[22px] desktop:py-3 desktop:text-base" : "px-[18px] py-3.5 text-base desktop:px-6 desktop:py-4 desktop:text-[1.1rem]"} ${variants[variant]} ${className}`;
  if (href.startsWith("/") && !props.download) {
    return <Link href={href} className={classes} {...props} />;
  }
  return <a href={href} className={classes} {...props} />;
}
