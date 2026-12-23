import { about, skills } from "@/content/about";

export function About() {
  return (
    <section id="about" className="mx-auto grid max-w-[1248px] gap-14 px-6 py-24 lg:grid-cols-2 lg:gap-20 lg:py-32">
      <div>
        <h2 className="text-3xl font-display tracking-[-0.01em] sm:text-[2.125rem]">About</h2>
        <div className="mt-6 max-w-[34rem] space-y-5 text-xl leading-relaxed">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
      <dl className="divide-y divide-line border-y border-line">
        {skills.map((skill) => (
          <div key={skill.name} className="grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
            <dt className="font-semibold">{skill.name}</dt>
            <dd className="text-body">{skill.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
