import type { ReactNode } from "react";
import type { BugReport as Report } from "@/content/qa";

export function BugReport({ report }: { report: Report }) {
  return (
    <article id={report.id.toLowerCase()} className="grid gap-8 border-b border-line py-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
      <div>
        <h3 className="text-2xl font-display leading-tight tracking-[-0.01em] sm:text-[1.75rem]">{report.title}</h3>
        <dl className="mt-5 grid grid-cols-[6.5rem_1fr] gap-y-1.5 text-base">
          <Fact name="Report" value={report.id} />
          <Fact name="Severity" value={report.severity} />
          <Fact name="Status" value={report.status} />
          <Fact name="Setup" value={report.environment} />
        </dl>
      </div>
      <div className="space-y-7">
        <Part title="Steps to reproduce">
          <ol className="list-decimal space-y-1 pl-6">
            {report.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </Part>
        <div className="grid gap-7 sm:grid-cols-2 sm:gap-10">
          <Part title="Expected">{report.expected}</Part>
          <Part title="Actual">{report.actual}</Part>
        </div>
        <Part title="Cause">{report.cause}</Part>
        <Part title={report.status === "Fixed" ? "Fix" : "What I tried"}>
          {report.fix.map((step) => (
            <p key={step} className="mt-1">
              {step}
            </p>
          ))}
        </Part>
        <Part title="Result">{report.check}</Part>
      </div>
    </article>
  );
}

function Fact({ name, value }: { name: string; value: string }) {
  return (
    <>
      <dt className="text-body">{name}</dt>
      <dd>{value}</dd>
    </>
  );
}

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h4 className="font-semibold">{title}</h4>
      <div className="mt-1 text-body">{children}</div>
    </div>
  );
}
