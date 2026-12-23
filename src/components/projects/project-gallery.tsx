import Image, { type StaticImageData } from "next/image";
import facultyDashboard from "@/assets/projects/faculty-submission-system/dashboard.webp";
import greenmap from "@/assets/projects/greenmap/map.webp";
import lmsBuilder from "@/assets/projects/lms/builder.webp";
import lmsCourses from "@/assets/projects/lms/courses.webp";
import minecraftConsole from "@/assets/projects/minecraft-server-manager/console.webp";
import minecraftDashboard from "@/assets/projects/minecraft-server-manager/dashboard.webp";
import minecraftPlayers from "@/assets/projects/minecraft-server-manager/players.webp";

type Shot = { src: StaticImageData; caption: string };

const galleries: Record<string, { phone?: boolean; shots: Shot[] }> = {
  lms: {
    shots: [
      { src: lmsCourses, caption: "The course list for an LMS admin, with sample courses." },
      { src: lmsBuilder, caption: "The course builder, with a sample course." },
    ],
  },
  "minecraft-server-manager": {
    phone: true,
    shots: [
      { src: minecraftDashboard, caption: "Dashboard" },
      { src: minecraftConsole, caption: "Live console" },
      { src: minecraftPlayers, caption: "Players" },
    ],
  },
  greenmap: {
    shots: [{ src: greenmap, caption: "The public map, with barangay boundaries and tree reports." }],
  },
  "faculty-submission-system": {
    shots: [{ src: facultyDashboard, caption: "The faculty dashboard, with a test account and test submissions." }],
  },
};

export function ProjectGallery({ slug }: { slug: string }) {
  const gallery = galleries[slug];
  if (!gallery) return null;

  if (gallery.phone) {
    return (
      <div className="mt-14 rounded-md bg-wash px-6 py-12 sm:py-16">
        <div className="mx-auto grid max-w-[60rem] justify-items-center gap-10 sm:grid-cols-3">
          {gallery.shots.map((shot) => (
            <figure key={shot.caption} className="w-full max-w-[270px]">
              <Image src={shot.src} alt="" sizes="270px" className="rounded-[26px] border-[6px] border-ink" />
              <figcaption className="mt-4 text-center text-base text-body">{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 text-center text-base text-body">Shown with a mock server and made-up players.</p>
      </div>
    );
  }

  return (
    <div className="mt-14 space-y-12">
      {gallery.shots.map((shot) => (
        <figure key={shot.caption}>
          <Image src={shot.src} alt="" sizes="(min-width: 1248px) 1200px, 94vw" className="w-full rounded-md border border-line-strong" />
          <figcaption className="mt-3 text-base text-body">{shot.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
