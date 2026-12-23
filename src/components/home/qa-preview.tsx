import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { bugReports } from "@/content/qa";

export function QaPreview() {
  return (
    <section className="border-y border-line bg-wash">
      <div className="mx-auto grid max-w-[1248px] gap-12 px-6 py-20 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:py-28">
        <div>
          <h2 className="text-4xl font-display leading-[1.1] tracking-[-0.015em] sm:text-5xl sm:leading-[1.08]">
            I test my server like a product
          </h2>
          <p className="mt-5 max-w-lg text-body">
            I host a modded Minecraft server for ten players. When something breaks, I reproduce it, find the cause, fix it and write it up.
          </p>
          <Link href="/qa" className="mt-6 inline-flex items-center gap-2 font-semibold text-accent underline-offset-4 hover:underline">
            Read the QA reports
            <ArrowRight aria-hidden className="size-5" />
          </Link>
        </div>
        <ul className="divide-y divide-line-strong border-y border-line-strong">
          {bugReports.map((report) => (
            <li key={report.id}>
              <Link href={`/qa#${report.id.toLowerCase()}`} className="group block py-6">
                <span className="block text-xl font-display leading-snug group-hover:text-accent sm:text-2xl sm:leading-snug">
                  {report.title}
                </span>
                <span className="mt-2 block text-base text-body">
                  {report.severity} severity, {report.status.toLowerCase()}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
