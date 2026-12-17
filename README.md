# Yasmin Hosseinzadeh – Portfolio (Next.js)

Next.js App Router, JavaScript, Tailwind CSS v4. No backend, database or CMS.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Fill in your content (all in `src/data/`)
- `personal.js`: email, CV path, profile image, GitHub/LinkedIn, OG image
- `projects.js`: `image`, `gallery` (`[{ src, alt }]`), `liveUrl`, `githubUrl`; verify each `status`
- Put files in `public/` (e.g. `public/cv/yasmin.pdf` → `cvUrl: "/cv/yasmin.pdf"`)
- Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your real domain

Empty values are hidden automatically; nothing renders a broken link or image.
