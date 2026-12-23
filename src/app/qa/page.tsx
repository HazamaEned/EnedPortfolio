import type { Metadata } from "next";
import { BugReport } from "@/components/qa/bug-report";
import { TestCaseTable } from "@/components/qa/test-case-table";
import { bugReports, testPlan } from "@/content/qa";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "QA reports",
  description: `Bug reports, a test plan and test cases from the modded Minecraft server ${site.name} hosts.`,
};

const heading = "text-3xl font-display tracking-[-0.01em] sm:text-[2.125rem]";

export default function QaPage() {
  return (
    <div className="mx-auto max-w-[1248px] px-6 pb-24 pt-10 sm:pt-16">
      <h1 className="text-[clamp(2.5rem,6.2vw,4.75rem)] font-display leading-[1.05] tracking-[-0.015em]">QA reports</h1>
      <p className="mt-6 max-w-[46rem] text-xl leading-normal text-body sm:text-2xl sm:leading-normal">
        I host a modded Minecraft server for ten players and test it like a product. These are the bugs I found, how I traced them and what fixed them.
      </p>

      <section className="mt-16">
        <h2 className={heading}>Bugs</h2>
        <div className="mt-6 border-t border-line">
          {bugReports.map((report) => (
            <BugReport key={report.id} report={report} />
          ))}
        </div>
      </section>

      <section className="mt-20 grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div>
          <h2 className={heading}>Test plan</h2>
          <p className="mt-3 text-body">What I check before and after every update.</p>
        </div>
        <dl className="divide-y divide-line border-y border-line">
          {testPlan.map((item) => (
            <div key={item.name} className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
              <dt className="font-semibold">{item.name}</dt>
              <dd className="text-body">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-20">
        <h2 className={heading}>Test cases</h2>
        <TestCaseTable />
      </section>

      <section className="mt-20 grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <h2 className={heading}>What I learned</h2>
        <div className="max-w-[42rem] space-y-5 text-xl leading-relaxed">
          <p>
            The voice chat and join bugs both looked like “the server is broken” to players, but one was in the network path and the other in file versions. Reading the logs and changing one thing at a time found each cause faster than guessing.
          </p>
          <p>
            The lag only appeared when a single player explored new terrain. I now test with one player exploring as well as with several players online.
          </p>
        </div>
      </section>
    </div>
  );
}
