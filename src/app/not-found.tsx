import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1248px] px-6 pb-32 pt-16">
      <h1 className="text-5xl font-display tracking-[-0.015em]">This page doesn’t exist</h1>
      <p className="mb-8 mt-4 text-xl text-body">The link may be old or mistyped.</p>
      <ButtonLink href="/#projects">See the projects</ButtonLink>
    </div>
  );
}
