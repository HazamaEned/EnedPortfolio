export type Project = {
  slug: string;
  name: string;
  summary: string;
  intro: string;
  role: string;
  context: string;
  when: string;
  status: string;
  work: { title: string; detail: string }[];
  features: string[];
  stack: string[];
  team?: string;
  code: string | null;
  /** Shown instead of a link when the code is private. */
  codeNote?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "lms",
    name: "LMS",
    summary: "Companies build courses, assign training and track progress.",
    intro:
      "A learning management system planned as the Learning module of AurvantaOS. It currently runs as a standalone pilot. I work on it full stack, from the database to the interface.",
    role: "Full-stack developer intern",
    context: "Internship at Hartech Trading Corp, team project",
    when: "December 2026 to present",
    status: "Pilot, in development",
    work: [
      {
        title: "Split the API into two services",
        detail: "Moved it from Express to a Go service for reads and a Laravel service for writes.",
      },
      {
        title: "Student subscriptions",
        detail: "Added plans and payment through Xendit in test mode, with a receipt emailed after each payment.",
      },
      {
        title: "Public company pages",
        detail: "Students can find a company, register on its page and join it.",
      },
      {
        title: "Interactive video lessons",
        detail: "Built the player with knowledge checks, answer feedback and transcripts.",
      },
      {
        title: "Certificates, reports and notifications",
        detail: "Added course certificates, reports, a notification bell and an audit log.",
      },
      {
        title: "Cohorts",
        detail: "Added squads, milestones and sections that open on a schedule.",
      },
      {
        title: "Automated tests",
        detail: "Wrote unit, integration and end-to-end tests, plus checks that catch unsafe database migrations.",
      },
    ],
    features: [
      "Course builder with sections, lessons and quizzes",
      "Separate views for LMS admins, client managers and students",
      "Course assignments, progress tracking and certificates",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Go", "Laravel", "Supabase", "Cloudflare R2", "Docker"],
    code: null,
    codeNote: "The code is private because this is company work.",
  },
  {
    slug: "aurvantaos",
    name: "AurvantaOS",
    summary: "Bug fixes and polish on a large business platform.",
    intro:
      "An enterprise platform for running a workspace, covering finance, HR, bookings, CRM and support. A larger team built it. I fixed bugs and polished existing features.",
    role: "Developer intern, bug fixing and polish",
    context: "Internship at Hartech Trading Corp, team project",
    when: "December 2026 to present",
    status: "Private",
    work: [
      {
        title: "Contract templates",
        detail: "Fixed an error that stopped templates being created from .docx files, then added viewing and editing for uploaded templates.",
      },
      {
        title: "Duplicate notifications",
        detail: "Removed the second pop-up that appeared when someone created, edited or deleted a record.",
      },
      {
        title: "Broken notification links",
        detail: "Fixed notifications for locations, spaces, contracts, plans and more that opened a 404 page.",
      },
      {
        title: "Sidebar and date picker",
        detail: "Stopped sidebar tabs from moving when clicked, and fixed a date picker that was half hidden in invoices.",
      },
      {
        title: "TypeScript errors",
        detail: "Resolved type errors across several backend modules.",
      },
      {
        title: "Regression tests",
        detail: "Added tests with several of these fixes so the bugs are caught if they return.",
      },
    ],
    features: ["Finance and invoicing", "HR and payroll", "Space bookings", "CRM, contracts and support"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Express", "PostgreSQL", "Drizzle"],
    code: null,
    codeNote: "The code is private because this is company work.",
  },
  {
    slug: "minecraft-server-manager",
    name: "Minecraft Server Manager",
    summary: "An Android app for managing a Minecraft server from your phone.",
    intro:
      "I host a modded Minecraft server for friends on a Windows 11 laptop. This app lets me manage a server like it from an Android phone on the same Wi-Fi, without going to the laptop.",
    role: "Solo developer",
    context: "Personal project",
    when: "December 2026 to present",
    status: "In development, tested with mock servers so far",
    work: [
      {
        title: "Server controls",
        detail: "Start, stop, restart or force stop the server, with live status and startup progress.",
      },
      {
        title: "Live console",
        detail: "Read the server log as it happens and send commands from the phone.",
      },
      {
        title: "Player management",
        detail: "See who is online, and kick, ban, op or whitelist players.",
      },
      {
        title: "World backups",
        detail: "Back up the world with a progress bar, or restart with a countdown that warns players first.",
      },
      {
        title: "Crash recovery",
        detail: "The backend starts the server again if it crashes.",
      },
      {
        title: "Automated tests",
        detail: "Both the Flutter app and the Node.js backend have their own tests.",
      },
    ],
    features: [],
    stack: ["Flutter", "Dart", "Node.js", "HTTP", "WebSocket"],
    code: "https://github.com/HazamaEned/MobileMinecraftServerManager",
  },
  {
    slug: "greenmap",
    name: "GreenMap",
    summary: "A public map for reporting trees in Pasig City that need attention.",
    intro:
      "A web map that helps Pasig City report trees that need trimming or have fallen, and schedule the work. It was my team's capstone project.",
    role: "Developer on a team of three",
    context: "Capstone project",
    when: "2026",
    status: "Live",
    work: [
      {
        title: "Map search",
        detail: "Wrote the first version of search filtering on the map.",
      },
      {
        title: "Barangay boundaries",
        detail: "Fixed how the boundary lines are drawn on the map.",
      },
      {
        title: "Database",
        detail: "Connected the app to its database, then moved it to the cloud on TiDB.",
      },
      {
        title: "Deployment",
        detail: "Put the site on Vercel and the backend on Render, and got sign-in and requests working between the two.",
      },
    ],
    features: [
      "Public tree map with species filters",
      "Reports for trimming and fallen trees",
      "Review and approval before a report is published",
      "Boundaries for all 30 barangays",
    ],
    stack: ["JavaScript", "HTML", "CSS", "Leaflet", "PHP", "MySQL", "TiDB Cloud", "Cloudinary", "Docker", "Vercel", "Render"],
    team: "Built with Jan Edlan Maloto and Yrvine Cholo Hiteroza.",
    code: "https://github.com/HazamaEned/Greenmap",
    live: "https://greenmap-eta.vercel.app/",
  },
  {
    slug: "faculty-submission-system",
    name: "Faculty Submission System",
    summary: "A desktop app where faculty submit course requirements and deans review them.",
    intro:
      "A desktop app designed for Pamantasan ng Lungsod ng Pasig. Deans set requirements with deadlines, faculty upload their files, and deans approve them or send them back. It was a class project, and I wrote most of the backend.",
    role: "Developer on a team of five, mostly backend",
    context: "Third-year BSIT class project",
    when: "March to May 2026",
    status: "Class project, not used by the school",
    work: [
      {
        title: "File submissions",
        detail: "Faculty upload files for each requirement, and can send a corrected version if a dean rejects them.",
      },
      {
        title: "Dean review",
        detail: "Deans open or download the files, then approve or reject them with remarks.",
      },
      {
        title: "App server",
        detail: "Set up the Express server that stores the files and connects the desktop app to MySQL.",
      },
      {
        title: "Reports",
        detail: "Added semester, faculty and late submission reports for deans, and the first working version of the admin reports.",
      },
      {
        title: "Semesters and departments",
        detail: "Admins can open a submission window for a semester and manage departments.",
      },
      {
        title: "Notifications and audit log",
        detail: "Faculty hear about new requirements and reviewed files, and deans about new submissions. Each submission and decision is logged.",
      },
      {
        title: "Access fixes",
        detail: "Stopped departments from seeing each other’s requirements, and inactive users from logging in.",
      },
    ],
    features: [
      "Separate views for faculty, deans and admins",
      "Reminders before a deadline",
      "Password changes confirmed with an emailed code",
      "Archives of past submissions",
    ],
    stack: ["Electron", "JavaScript", "HTML", "CSS", "Node.js", "Express", "MySQL", "Chart.js"],
    team: "Built with James Carl Soriano, Jan Edlan Maloto, Yrvine Cholo Hiteroza and Trisha Eunice Enciso.",
    code: null,
    codeNote: "The code is private.",
  },
];
