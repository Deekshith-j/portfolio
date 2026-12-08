# Deekshith J · Student portfolio

A Next.js portfolio about learning by building, from a cobalt D opening to a scroll-driven toolbox and a pencilled handshake.

## Run locally

Use Node.js 22 LTS or newer.

```sh
npm ci
npm run dev
```

Open [localhost:3137](http://127.0.0.1:3137). Run `npm run typecheck` and `npm run build` to check the production app.

## Update content

- `src/data/site.ts` holds the profile, contact details, social links, and achievements.
- `src/data/timeline.ts` holds education and experience.
- `src/data/projects.ts` lists the résumé projects and this portfolio. The `featured` field controls which entries appear on the homepage.
- `src/data/skills.ts` holds the résumé skills displayed in the logo marquee. `src/data/student-tools.ts` selects tools for the animated tray. Logos in `public/media/tech` are from [Simple Icons](https://github.com/simple-icons/simple-icons).
- `src/data/certificates.ts` contains the three labeled placeholder entries. Replace them with real certificates and add credential links or images as available.
- The certificate deck uses Stack by David Haz from [React Bits](https://reactbits.dev/components/stack). Its license is included in `src/components/vendor/react-bits/LICENSE.md`.
- `public/media` contains the artwork and project images. The contact artwork came from the supplied pencil sketch. The hero study was generated for this portfolio with ImageGen.
- The GitHub activity section refreshes hourly. With a server-only `GITHUB_TOKEN`, it uses GitHub GraphQL. Without a token, it reads the public profile calendar. If both are unavailable, it shows a dated snapshot for the portfolio owner. Set `GITHUB_USERNAME` to override the profile.

## Contact and deployment

Copy `.env.example` to `.env.local` if you need to override `NEXT_PUBLIC_CONTACT_EMAIL`. The contact icons open email, LinkedIn, and GitHub.

In Vercel, import the repository as a Next.js app and set `SITE_URL` to the final HTTPS domain.
