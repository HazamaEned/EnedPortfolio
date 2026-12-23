import type { ComponentProps } from "react";

const styles = {
  primary: "bg-accent text-card hover:bg-accent-dark",
  secondary: "border border-line-strong hover:border-ink",
};

export function ButtonLink({ variant = "primary", className = "", ...props }: ComponentProps<"a"> & { variant?: keyof typeof styles }) {
  return (
    <a
      className={`inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-lg font-semibold leading-tight transition-colors ${styles[variant]} ${className}`}
      {...props}
    />
  );
}
