import { About } from "@/components/home/about";
import { Hero } from "@/components/home/hero";
import { ProjectGrid } from "@/components/home/project-grid";
import { QaPreview } from "@/components/home/qa-preview";

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectGrid />
      <QaPreview />
      <About />
    </>
  );
}
