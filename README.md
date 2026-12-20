# Hisamu Gomi — Portfolio

Personal portfolio site, live at <https://hisamugomi.vercel.app>.

Built with Next.js, Tailwind CSS, [shadcn/ui](https://ui.shadcn.com/) and [Magic UI](https://magicui.design/), based on the [Magic UI portfolio template](https://github.com/magicuidesign/portfolio) (MIT, see `LICENSE`).

## Editing content

Almost everything on the site comes from one file: [`src/data/resume.tsx`](./src/data/resume.tsx).
Fields left empty (`""`) are hidden on the page — search the file for `TODO`.

- Profile photo: `public/me.jpg`
- Blog posts (optional): add `.mdx` files to `content/`

## Running locally

Requires Node.js and pnpm.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Then open http://localhost:3000.

## Deploying

The site is deployed on Vercel. Every push to `main` redeploys it automatically.
