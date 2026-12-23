import { ArrowUpRight, Download } from "lucide-react";
import { site } from "@/content/site";

export function Contact() {
  return (
    <footer id="contact" className="on-accent bg-accent text-card">
      <div className="mx-auto max-w-[1248px] px-6 py-20 sm:py-28">
        <h2 className="max-w-4xl text-4xl font-display leading-[1.08] tracking-[-0.015em] sm:text-6xl">
          Hiring for <span className="whitespace-nowrap">full-stack</span> or QA?
        </h2>
        <p className="mt-5 max-w-xl text-xl text-wash">I’m open to both. Email is the quickest way to reach me.</p>
        <a
          href={`mailto:${site.email}`}
          className="mt-8 inline-block py-2 text-[clamp(1.0625rem,5.4vw,2.25rem)] font-semibold underline decoration-2 underline-offset-8 hover:decoration-4"
        >
          {site.email}
        </a>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-2 text-xl">
          {[
            { href: site.linkedin, label: "LinkedIn" },
            { href: site.github, label: "GitHub" },
          ].map((link) => (
            <li key={link.label}>
              <a href={link.href} className="inline-flex items-center gap-1.5 py-2 underline-offset-4 hover:underline">
                {link.label}
                <ArrowUpRight aria-hidden className="size-5" />
              </a>
            </li>
          ))}
          {site.resume && (
            <li>
              <a href={site.resume} download className="inline-flex items-center gap-1.5 py-2 underline-offset-4 hover:underline">
                Resume (PDF)
                <Download aria-hidden className="size-5" />
              </a>
            </li>
          )}
        </ul>
      </div>
    </footer>
  );
}
