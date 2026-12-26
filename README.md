# Portfolio
Run: `npm install`, then `npm run dev` (http://localhost:3000). Production: `npm run build && npm start`.
Settings (`.env.local`, or Vercel environment variables):
- NEXT_PUBLIC_FORMSPREE_ID: form ID from formspree.io. Without it, the site shows your email instead of the form.
- NEXT_PUBLIC_SITE_URL: your live address, for link previews.
Deploy: push to GitHub, import the repo in Vercel, add the settings, deploy.
Content lives in `src/data/content.ts`. Projects stay hidden until `visible: true`.
