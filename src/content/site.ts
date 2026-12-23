import { existsSync } from "node:fs";
import { join } from "node:path";

const name = "Christian Benedict B. Juson";
const resumeFile = "benedict-juson-resume.pdf";

export const site = {
  name,
  headline: "Full-stack developer who fixes what breaks",
  intro:
    "I’m Benedict. I build features, then trace and fix the bugs that stop them working. I’m based in Pasig City, Philippines.",
  description:
    `${name} is a full-stack developer in Pasig City, Philippines, who builds features and fixes what breaks. See projects and QA reports.`,
  email: "benedictjuson614@gmail.com",
  linkedin: "https://www.linkedin.com/in/christian-benedict-juson-0998a8422/",
  github: "https://github.com/HazamaEned",
  // Resume links appear once this file is in public/ and the site is rebuilt.
  resume: existsSync(join(process.cwd(), "public", resumeFile)) ? `/${resumeFile}` : null,
};
