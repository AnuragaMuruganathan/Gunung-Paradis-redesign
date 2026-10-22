import { ArrowUpRight } from "lucide-react";

type Variant = "gold" | "light" | "outline-light" | "outline-dark" | "indigo";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-indigo-night hover:bg-[#d0bf1c]",
  light: "bg-white text-indigo hover:bg-sky-soft",
  indigo: "bg-indigo text-white hover:bg-indigo-deep",
  "outline-light": "border border-white/45 text-white hover:bg-white hover:text-indigo",
  "outline-dark": "border border-indigo/30 text-indigo hover:bg-indigo hover:text-white",
};

type Props = {
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  external?: boolean;
  icon?: boolean;
  className?: string;
  children: React.ReactNode;
};

export default function Button({ href, onClick, variant = "gold", external, icon = true, className = "", children }: Props) {
  const cls = `group inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-[0.95rem] font-bold tracking-wide uppercase transition-[background-color,color,transform] duration-300 ease-out-quart active:scale-[0.97] ${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-out-quart group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {content}
    </button>
  );
}
