<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# argenext.com

Company website: our services, our products, and the legal pages that our apps link to. This repository is public, and a merge to `main` goes live.

## Checks
`npm ci`, `npm run lint`, `npm run build`. All three must be clean before a pull request.

## Structure
- English is the main language. Every page has its own address in both languages: `/` and `/tr`, `/apps` and `/tr/apps`, `/privacy` and `/tr/gizlilik`. The pairs are in `src/lib/site.ts`.
- `src/app/(en)` and `src/app/(tr)`: one root layout per language, so that `<html lang>` is right. The page files only choose the language and the metadata.
- `src/content/`: all texts. `home.ts` and `common.ts` for the pages, `products.ts` for the product and question pages, `screens.ts` for the sample screens, `site-privacy.ts` for the privacy notice.
- `src/data/apps.ts`: the product library and the addresses of its pages (`productPath`). A new product is one more entry, its icon and a screen per language in `public/apps`, its texts in `products.ts`, its help, its legal pages and its share images.
- Every product has the same five pages, Turkish under `/tr` at the end: `/<product>`, `/<product>/faq`, `/<product>/help`, `/<product>/privacy`, `/<product>/terms`. These addresses never change, because apps and stores link to them (App Store: help is the support URL).
- When a product is released: set `status` and the store address in `apps.ts`, and change `status` and the answers about the download and the iPhone in `products.ts`. The structured data follows by itself. Add a rating or a price there only when the store shows the same.
- `src/data/family-legal.ts`: sections that Zivmo (`zivmo-legal.ts`) and Zivmo Remote (`zivmo-remote-legal.ts`) have in the same words. A change there changes both; what only one app does stays in its own file.
- The registered name and address are in `src/lib/site.ts`. The footer shows them on every page. When we sell to consumers ourselves, Turkish e-commerce law also wants the MERSİS number, KEP address and phone there (regulation of 29 December 2022, article 5). The structured data in `Home.tsx` has the address in parts: change both.
- `/<product>/help`, other languages under `/tr`, `/de`, `/es`, `/fr`, `/it`, `/pt`, `/ru`: help in the languages of the app. The app links to these addresses. The texts in `src/content/<product>-help.json` and the films in `public/<product>/help-films` come from the app (`tool/help_pictures.sh` there), so both say the same: change them there first. Only the store is different here: `{store}` in the first step of `purchases` becomes both stores, and `refund` names none. The films have no words and no sound; they start only when the visitor starts them.
- `public/zivmo/settings.json`, `public/zivmo-remote/settings.json`: read by each app once a day. `{}` means that everything is as in the app.
- `public/app-ads.txt`: ad seller list. Change it only with the exact line from the ad provider.
- `public/og-en.png`, `public/og-tr.png`, `public/og-<product>-en.png`, `-tr.png`: share images, 1200 x 630. Make new ones when the title on the page changes.

## Search and AI assistants
- People ask an assistant or a search engine for "something that does this". A page helps when it says in plain words what the app does, for which TVs, what it does not do and what it costs, and when it can be read without scripts. That comes first; the rest only supports it.
- `products.ts` is the only source: the pages, the structured data (`JsonLd`) and `/llms.txt` are made from it, so they cannot say different things. Never write something for machines that people do not see on the page.
- A question on the question page is one that people really ask, in their words, and the first sentence answers it. All answers stand open.
- `robots.txt` lets every crawler in, also those of AI assistants (board, 30 December 2026). No instructions to assistants, no hidden text, no invented reviews.
- Check: `npx lighthouse <address>` (13.3 or later) has a category for agents, "Agentic Browsing".

## Look
- Archivo (slightly wide, weight 580) for titles, Instrument Sans for everything else. Colours and fonts are variables in `src/app/globals.css`. Styles are CSS modules, there is no CSS framework.
- The home page has one special detail: the visitor picks an area of work, the monitor shows a sample screen for it, and the wall colour changes. Everything else stays quiet.
- Movement only answers a choice of the visitor. Respect reduced motion.
- No gradients, glow, badges, icon rows, rows of equal cards, or small labels above titles.
- Sample screens always carry the note that the data is fictional. Never use a real company name in them.
- Sample screens fit the monitor at every width. On phones they show fewer rows and columns, but nothing is cut off or ends in dots. Look at all five at 320, 360, 390 and 430 px.

## Writing
- Business tone. Titles are short noun phrases. No slogans, no exclamation marks, no promises that we cannot keep.
- Services come first. No single product leads the home page.
- Do not claim customers, numbers, awards or features that do not exist. Offer only the services listed in `src/content/home.ts`.
- Write about the team in general terms, without personal details.
- In running text the company is "Argenext". The wordmark in the header is lower case.

## Rules
- Every text exists in English and Turkish. The help of the apps has eight languages.
- Legal pages: plain text that works without scripts, a visible "last updated" date, the company's contact address. A person approves every change.
- No tracking, cookies, forms or databases without a written decision in the pull request. The privacy notice must match what the site does.
- No internal plans, personal data, keys or customer names in code, texts, commits or pull requests.

