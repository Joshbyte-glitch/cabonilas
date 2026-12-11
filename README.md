# Josh Brandon J. Cabonilas — Personal Portfolio

A production-oriented personal portfolio SPA built with React, TypeScript, Vite, Tailwind CSS, React Router, Framer Motion, and react-helmet-async.

## Features

- Responsive multi-page portfolio with lazy-loaded routes and animated page transitions
- Typed content in `src/data/content.ts`
- Projects with search, tag filters, detail pages, galleries, and lightbox
- About timeline, grouped skills, resume preview/download, notes, contact form, and custom 404
- Persistent light/dark theme with system preference fallback
- Accessible keyboard navigation, reduced-motion support, semantic landmarks, and visible focus states
- React Hook Form + Zod validation and EmailJS integration
- SEO titles, descriptions, canonical URLs, Open Graph metadata, sitemap, robots.txt, and favicon

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Install and run

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The generated static site is in `dist/`.

## Edit portfolio content

All replaceable portfolio content is centralized in `src/data/content.ts`:

- `site`: name, role, pitch, email, location, availability, resume URL, and social links
- `projects`: project cards and detail pages
- `skills`: skills and proficiency levels
- `timeline`: experience and education
- `interests`: personal interests
- `notes`: short articles and note content

Replace the Unsplash image URLs and sample project/GitHub links with your own assets and URLs. To host local images, put files in `public/` or `src/assets/` and update the matching content fields.

## Configure the contact form

1. Create an account at EmailJS and create an email service.
2. Create an EmailJS template with variables `from_name`, `from_email`, and `message`.
3. Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

On Windows PowerShell, use:

```powershell
Copy-Item .env.example .env
```

4. Add your values:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Restart the dev server after changing environment variables. If the keys are missing, the form shows a clear configuration error instead of sending.

## Resume

The resume page presents CV details directly and provides an email link to request the PDF.

## Deploy to Vercel

1. Push the project to GitHub, GitLab, or Bitbucket.
2. Import the repository at `https://vercel.com/new`.
3. Keep the framework preset as **Vite**; build command `npm run build`; output directory `dist`.
4. Add any `VITE_EMAILJS_*` variables under Project Settings → Environment Variables.
5. Deploy.

SPA routing is configured by `vercel.json`:

```json
{"rewrites":[{"source":"/(.*)","destination":"/index.html"}]}
```

## Deploy to Netlify

1. Push the project to a Git provider.
2. In Netlify, choose **Add new project** → **Import an existing project**.
3. Set build command to `npm run build` and publish directory to `dist`.
4. Add `VITE_EMAILJS_*` environment variables in Site configuration → Environment variables.
5. Deploy.

SPA routing is configured by `netlify.toml`:

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## Production checklist

- Replace sample name, biography, project content, social URLs, and imagery.
- Update the canonical domain in `src/components/Seo.tsx` and `public/sitemap.xml`.
- Update `public/robots.txt` with the final domain.
- Add real resume and project images.
- Configure EmailJS variables for Contact.
- Run `npm run lint` and `npm run build` before deploying.
