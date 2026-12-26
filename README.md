# Portfolio

The code of my portfolio website: project case studies, writing, a roadmap and a private admin area to edit all of it. Built by [Rajesh Gandhar](https://github.com/RajeshGandhar).

The website is in the [`site`](site) folder.

## What it does

- **Visitors** see project case studies, experience, writing, a resume page and an interactive map of a commerce stack.
- **I** edit projects, posts, skills, experience and media from an admin area with a login.
- **The contact form** checks what is sent and limits repeated messages.

## Built with

Next.js 16, React 19, TypeScript, Tailwind CSS 4, Prisma with PostgreSQL, Three.js, GSAP and Vitest.

## Run it on your computer

You need Node.js 22 and a PostgreSQL database.

```bash
git clone https://github.com/RajeshGandhar/portfolio.git
cd portfolio/site
npm install
npx prisma db push
npm run dev
```

Create `site/.env` first:

| Name | Needed for |
| :-- | :-- |
| `DATABASE_URL` | PostgreSQL connection |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH` | Admin login. The password is stored as a bcrypt hash. |
| `JWT_SECRET` | Login sessions |
| `NEXT_PUBLIC_SITE_URL` | Links and the sitemap |
| `GITHUB_TOKEN` | GitHub activity on the site (optional) |

## Tests

```bash
npm test             # login refresh, contact form and rate limit
npm run typecheck
```
