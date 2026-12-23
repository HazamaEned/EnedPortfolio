# Christian Benedict B. Juson: Portfolio

My personal portfolio. It shows the projects I have worked on, what I did on each one, and the QA reports I wrote for my own game server.

## Built with

Next.js (App Router), TypeScript and Tailwind CSS. Every page is static, and the site is set up to run on Cloudflare Workers.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the static site into `out/` |
| `npm start` | Serves `out/` in Cloudflare's local runtime (build first) |
| `npm run lint` | Checks the code with ESLint |

## Where things are

| Path | Contents |
| --- | --- |
| `src/app/` | Pages: home, projects and QA reports |
| `src/components/` | Page sections and shared pieces |
| `src/content/` | The text and project details |
| `src/assets/` | Photo and screenshots |

The LMS, Minecraft and Faculty Submission System screenshots use sample or test data.

## Contact

[LinkedIn](https://www.linkedin.com/in/christian-benedict-juson-0998a8422/) or benedictjuson614@gmail.com
