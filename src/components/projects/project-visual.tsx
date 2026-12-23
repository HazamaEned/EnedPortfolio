import { Check } from "lucide-react";
import Image from "next/image";
import facultyDashboard from "@/assets/projects/faculty-submission-system/dashboard.webp";
import greenmap from "@/assets/projects/greenmap/map.webp";
import lmsCourses from "@/assets/projects/lms/courses.webp";
import minecraftConsole from "@/assets/projects/minecraft-server-manager/console.webp";
import minecraftDashboard from "@/assets/projects/minecraft-server-manager/dashboard.webp";
import type { Project } from "@/content/projects";

const screens = {
  lms: { src: lmsCourses, alt: "LMS course list with six sample courses shown as cards" },
  greenmap: { src: greenmap, alt: "GreenMap showing Pasig City’s barangay boundaries and tree reports on a map" },
  "faculty-submission-system": {
    src: facultyDashboard,
    alt: "Faculty Submission System dashboard with submission counts and recent notifications",
  },
};

/** The picture at the bottom of a project card. */
export function ProjectVisual({ project }: { project: Project }) {
  if (project.slug === "minecraft-server-manager") {
    return (
      <div className="flex h-full justify-center gap-5 px-7 pt-7 sm:gap-8">
        <Phone src={minecraftDashboard} alt="Minecraft Server Manager dashboard with the server running" />
        <Phone src={minecraftConsole} alt="Minecraft Server Manager live console" />
      </div>
    );
  }
  if (project.slug === "lms" || project.slug === "greenmap" || project.slug === "faculty-submission-system") {
    const { src, alt } = screens[project.slug];
    return (
      <Image
        src={src}
        alt={alt}
        sizes="(min-width: 1024px) 560px, 92vw"
        className="ml-7 mt-7 h-full w-full max-w-none rounded-tl-md border-l border-t border-line-strong object-cover object-left-top"
      />
    );
  }
  return (
    <div className="grid h-full content-center gap-4 px-7">
      <h4 className="font-semibold">What I fixed</h4>
      <ul className="grid gap-2.5 text-lg leading-snug sm:text-xl">
        {project.work.slice(0, 5).map((item) => (
          <li key={item.title} className="flex items-center gap-3">
            <Check aria-hidden className="size-6 shrink-0 text-accent" strokeWidth={2.5} />
            {item.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Phone({ src, alt }: { src: typeof minecraftDashboard; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      sizes="220px"
      className="h-auto w-[44%] max-w-[210px] self-start rounded-t-[22px] border-x-[5px] border-t-[5px] border-ink"
    />
  );
}
