# Libisha Gurung – QA Portfolio

A personal portfolio built with React + Vite, plain CSS and Lucide icons.

## Run it locally

You need Node.js 20.19+ (or 22+) installed.

```bash
cd qa-portfolio
npm install      # first time only
npm run dev      # starts the site at http://localhost:5173
```

Other commands:

```bash
npm run build    # production build into /dist
npm run preview  # preview the production build
npm run lint     # check the code for problems
```

## Editing content

Almost everything you'll want to change is in **`src/data/portfolio.js`**:

| What | Where in `portfolio.js` |
| --- | --- |
| Email, LinkedIn, GitHub | `contact` (currently placeholders – replace them!) |
| Intro text, availability badge | `profile` |
| About paragraphs | `about` |
| Skills | `skillGroups` |
| Projects, GitHub/demo links, screenshots | `projects` |
| Leapfrog training (add dates with `period`) | `training` |
| Education | `education` |

### Resume
Replace `public/Libisha-Gurung-Resume.pdf` with your real resume (keep the same file name).

### Project links and screenshots
- Set `githubUrl` / `liveUrl` on a project to show its buttons. Empty `''` hides the button.
- Put screenshots in `public/projects/` and set `image: '/projects/your-file.png'`.

### Colours and fonts
Change the variables at the top of `src/index.css`.

## Contact form
There's no backend, so the form opens the visitor's email app with the message pre-filled
(sent to the email in `contact.email`). To receive messages directly, you can later connect a
free service such as Formspree or EmailJS in `src/components/Contact.jsx`.

## Project structure

```
src/
  data/portfolio.js      ← all text & links
  components/            ← one file (+ CSS) per section
  hooks/                 ← scroll helpers (active nav link, fade-in)
  index.css              ← theme colours, buttons, global styles
public/                  ← favicon, resume PDF, screenshots
```

## Deploying
Works on Vercel out of the box: import the repo, framework preset "Vite", then deploy.
