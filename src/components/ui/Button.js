import Link from "next/link";

const base =
  "inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium transition-colors";
const variants = {
  primary: "bg-accent text-white hover:bg-[#1b38b8]",
  secondary: "border border-ink/25 text-ink hover:border-ink hover:bg-surface",
  ghost: "text-accent hover:bg-accent-soft",
};

// Renders a disabled button when href is empty, so no broken link is ever shown.
export default function Button({ href = "", variant = "primary", external = false, download = false, className = "", children, ...props }) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (!href) {
    return (
      <button type="button" disabled aria-disabled="true" title="Available soon" className={`${cls} cursor-not-allowed opacity-50`} {...props}>
        {children}
      </button>
    );
  }
  if (external || download) {
    return (
      <a href={href} className={cls} {...(download ? { download: true } : href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })} {...props}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...props}>
      {children}
    </Link>
  );
}
