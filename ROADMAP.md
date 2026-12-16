# Roadmap

## Phase 1 — Foundation
1.1 Replace starter homepage with own title + intro paragraph
1.2 Push project to GitHub (public repo under my name)
1.3 Basic layout: header with site name + nav, footer (app/layout.tsx)
1.4 Load a Dzongkha-capable web font; confirm Dzongkha text renders

## Phase 2 — Words on screen
2.1 Word type (TypeScript interface): dzongkha, romanized, english, audio
2.2 words.ts with 5 everyday words
2.3 WordCard component; render 5 cards on a /dictionary page
2.4 Style cards with Tailwind; mobile-friendly

## Phase 3 — Search & word pages
3.1 Search box (client component, useState) filtering all 3 fields
3.2 Dynamic route /word/[slug] — one page per word
3.3 Grow list to ~100 words
3.4 Page titles/metadata per word (SEO basics)

## Phase 4 — Database
4.1 Learn SQL basics; install PostgreSQL locally
4.2 Design words table; migrate data from words.ts
4.3 Read words from DB in pages (server components)
4.4 Simple admin form to add words (protected)

## Phase 5 — Audio
5.1 Record pronunciation with a native speaker (content task)
5.2 Store audio files; add play button to cards and word pages

## Phase 6 — Launch v1
6.1 Decide site name; About page with my name
6.2 Deploy (Vercel) + custom domain
6.3 Contact/signup form
6.4 300-500 words, verified by a native speaker

## Later (hub sections)
- Learn the script (letters, reading)
- Collections: dzongs, places, festivals, oral histories
- Reading tools (scanned texts / OCR)
- Calendar, names guide, other languages
- Python/FastAPI service for NLP features