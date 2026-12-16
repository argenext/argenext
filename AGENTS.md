<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# argenext.com

Company website: who we are, our products, and the legal pages that our apps link to. This repository is public, and a merge to `main` goes live.

## Checks
`npm ci`, `npm run lint`, `npm run build`. All three must be clean before a pull request.

## Structure
- `src/app/`: pages. `src/lib/translations.ts`: all interface texts, Turkish and English.
- `/apps`: product library. One card per released or announced product, from one data file.
- `/<product>/privacy` and `/<product>/terms`: legal pages per product, in English and Turkish. These addresses never change, because apps and stores link to them.
- `public/app-ads.txt`: ad seller list. Change it only with the exact line from the ad provider.

## Rules
- Every text exists in Turkish and English.
- Do not claim customers, numbers, awards or features that do not exist.
- Legal pages: plain text without scripts, a visible "last updated" date, the company's contact address. A person approves every change.
- No tracking, cookies, forms or databases without a written decision in the pull request.
- Keep the current look: Geist, dark background, few effects. Respect reduced motion.
- No internal plans, personal data, keys or customer names in code, texts, commits or pull requests.
