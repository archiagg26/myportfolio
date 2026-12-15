# The Archi Universe

Use Node 22.18 or newer and npm. From the project directory run

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. On Windows use npm.cmd if PowerShell blocks npm.ps1. Run `npm run build` for strict TypeScript checks and the production files in `dist`. Use `npm run preview` to inspect that build.

## Update the portfolio

Edit [src/data.ts](src/data.ts). Public paths start with / and omit public. File names are case sensitive on Netlify.

- Add a tightly cropped transparent portrait at `public/images/archi-hero.png`. The labeled cherry illustration automatically gives way to the photo on reload. Check the crop at narrow and wide widths.
- Add the real PDF at `public/resume.pdf`. Both download links appear when the server returns a PDF content type on HEAD.
- Set me.email to a plain address and me.linkedin and me.github to full HTTPS URLs. Toggle me.available to show or hide the opportunity indicator. Review the draft introduction and personality notes before launch.
- Put compressed photos in `public/images/about/` and set me.photos entries to paths such as `/images/about/delhi.webp` with matching captions.
- Edit [src/projects.ts](src/projects.ts) for Selected Work. Paste public Canva view URLs in canva or add real PDF decks to public/decks using creovate.pdf, creatorlink.pdf, caredetect.pdf or cityconnect.pdf. Canva takes priority. Screenshots and muted WebM recordings are in public/images/projects. Each project uses its lowercase name with .jpg, -mobile.jpg, -feature.jpg and .webm. Leave github blank for unavailable repositories.
- Each win uses an array in the order title, result, date, photo path, certificate image path. For example, append `"", "", "/images/achievements/ignite.webp"` after the result for a certificate alone. Use legible PNG, JPEG or WebP images and remove private details before publishing.
- Cover animation and portrait layering live in src/Cover.tsx and src/editorial.css. Reduced motion skips the entrance sequence. Use a tightly cropped waist-up portrait with the face above the midpoint. The contact section reuses it. The first me.photos entry sets the About portrait.

## Deployment

Netlify builds and publishes dist. Contact links and the public résumé are configured in src/data.ts.

## Browser smoke test

After a build run `node check.mjs` with Google Chrome installed. Playwright serves built files through request interception at desktop and phone sizes, checks direct contact links and the PDF download. No messages leave the browser. Screenshots go to test-results.

