# Aniket Patil - Portfolio

A responsive personal portfolio for Aniket Patil, a React.js and TypeScript frontend developer with experience in AI and LLM integration. Built with React, TypeScript, Vite, and Tailwind CSS v4.

## Features

- Single-page portfolio with About, Skills, Experience, Projects, Education, Awards, and Contact sections
- Responsive layout with a persistent dark/light theme toggle
- Interactive impact and performance charts powered by Recharts
- Filterable project cards and an architecture view for the AI-enabled marketplace project
- Contact form powered by Web3Forms
- Resume and profile assets served from the `public` directory

## Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm

## Run locally

```bash
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`) in the terminal.

## Contact form configuration

The contact form submits directly to Web3Forms. To enable submissions:

1. Create a Web3Forms access key.
2. Copy `.env.example` to `.env.local`.
3. Set the key in `.env.local`:

   ```env
   VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
   ```

4. Restart the Vite development server.

Set the same environment variable in your deployment provider's build settings. The `VITE_` prefix means this value is included in the browser bundle; use only the Web3Forms access key intended for client-side forms, never a private API credential. Without a configured key, the site still runs, but contact form submissions will not work.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite development server |
| `npm run build` | Type-check the project and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

Production files are generated in `dist/`. Build with `npm run build`, then deploy the contents of `dist/` to a static hosting provider.

## Updating portfolio content

- Project descriptions, categories, impacts, and skills: `src/data/portfolioData.ts`
- Hero copy: `src/sections/Hero.tsx`
- Work history: `src/sections/Experience.tsx`
- Education and awards: `src/sections/EducationAwards.tsx`
- Contact email and social links: `src/sections/Contact.tsx`
- Profile photo: `public/profile/Aniket-Patil.jpeg`
- Resume PDF: `public/resume/Aniket_Patil_Resume.pdf`

Keep personal information limited to what should be public on the portfolio. Do not add sensitive resume details such as date of birth or a full street address.

## Project structure

```text
public/
  profile/       Profile image
  resume/        Downloadable resume
src/
  components/    Shared UI components
  data/          Portfolio projects and skill data
  sections/      Single-page portfolio sections
  types/         Shared TypeScript types
```
