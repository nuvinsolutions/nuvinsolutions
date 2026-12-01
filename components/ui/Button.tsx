import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "accent" | "secondary" | "secondaryOnDark";
type Size = "md" | "sm";

const variants: Record<Variant, string> = {
  primary: "button-primary text-white",
  // Orange buttons use NAVY text (5.4:1). White on orange fails contrast.
  accent: "button-accent text-navy",
  secondary: "button-secondary text-navy",
  secondaryOnDark: "button-secondary-on-dark text-white",
};

const sizes: Record<Size, string> = {
  md: "h-12 px-6 text-[0.9375rem]",
  sm: "h-10 px-5 text-sm",
};

type Common = {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  className?: string;
  children: React.ReactNode;
};

type ButtonProps =
  | (Common & { href: string; external?: boolean; type?: never; disabled?: never; onClick?: never })
  | (Common & { href?: undefined; external?: never; type?: "button" | "submit"; disabled?: boolean; onClick?: () => void });

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", arrow = true, className, children } = props;
  const classes = cn(
    "button-interactive group inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold whitespace-nowrap",
    "disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-200 ease-nuvin group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (props.href !== undefined) {
    if (props.external) {
      return (
        <a href={props.href} target="_blank" rel="noopener noreferrer" className={classes}>
          {content}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      );
    }
    return (
      <Link href={props.href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={props.type ?? "button"} disabled={props.disabled} onClick={props.onClick} className={classes}>
      {content}
    </button>
  );
}
