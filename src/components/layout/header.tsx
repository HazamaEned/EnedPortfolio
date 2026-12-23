import Link from "next/link";
import { site } from "@/content/site";

const links = [
  { href: "/#projects", label: "Projects" },
  { href: "/qa", label: "QA reports" },
  { href: "/#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="border-b-[3px] border-double border-line-strong">
      <div className="mx-auto flex max-w-[1248px] flex-wrap items-center justify-between gap-x-8 px-6 pb-2 pt-4 sm:h-22 sm:py-0">
        <Link href="/" className="py-2 font-display text-[clamp(1.125rem,5.6vw,1.375rem)]">
          {site.name}
        </Link>
        <nav aria-label="Main" className="-mx-2 flex text-base sm:gap-4 sm:text-lg">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="px-2 py-2.5 underline-offset-4 hover:text-accent hover:underline">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
