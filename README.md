# AI Accountability Court — এআই জবাবদিহি আদালত

An interactive courtroom/docket website reviewing the world AI updates of **26 December 2026** through one question: **when AI acts, who is responsible?**

Predicted live URL (after approval and deployment): https://isahakdev.github.io/ai-accountability-court/

## What's inside

- **Today's Docket** — the day's AI stories as case cards with category filters (Law & Courts, Privacy & Rights, Models & Tools, Reliability, Society); each card opens a case-file dialog with facts, why it matters, and the source with date and link.
- **Verdict Simulator** — pick your agent's autonomy level, toggle the safeguards you actually have, and get a readiness score, a verdict (Not ready / Conditional release / Court-ready), and the list of missing safeguards.
- **Court Calendar** timeline, **Rules of the Court** builder checklist, **Evidence Room** source list, and an FAQ accordion.
- English first by default with a full Bengali (বাংলা) translation toggle, light/dark theme toggle, sticky navbar with phone hamburger menu, phone-first responsive layout, and real Unsplash photos.

## AI updates reviewed (26 December 2026, with sources)

1. **India AI liability consultation** — public views on an AI-specific law and accountability for autonomous agents making payments, sharing data, or acting beyond authority. AI.info Daily (citing MyGov Innovate India): https://ai.info/daily/2026-12-26
2. **Illinois AI accountability laws** take effect 1 January 2027, ahead of US federal legislation. All Advanced AI (citing CBS News): https://alladvancedai.com/blog/ai-news-december-26-2026
3. **New York data-center law** — facilities of 20MW+ must reach at least 70% renewable energy by 2040, lose state sales-tax breaks, fund community investments; permitting pause extended after environmental review. AI.info Daily (citing the Office of Governor Kathy Hochul): https://ai.info/daily/2026-12-26
4. **South Korea AI-assisted K-pop royalties** from 2027 if human contribution is verified, after an AI-generated track topped charts. All Advanced AI: https://alladvancedai.com/blog/ai-news-december-26-2026
5. **Dutch court orders Meta to stop selling AI glasses** immediately, bars using recordings for AI training, GDPR violation, penalties up to €10 million. AI Radar (citing The Decoder): https://www.jesusprodriguez.com/en/ai/2026-12-26/
6. **Claude Opus 5.6 guardrail over-compliance** confirmed by an Anthropic employee; users advised to prune self-made rule files. All Advanced AI: https://alladvancedai.com/blog/ai-news-december-26-2026
7. **Anthropic privacy debate** — opted-out traces, Section 2 vs Section 10, 30-day retention, reinforcement-learning environments question. All Advanced AI: https://alladvancedai.com/blog/ai-news-december-26-2026
8. **OpenAI sound generation** for paid ChatGPT/Codex — sound effects, ambience, instrumental music, speech; no voice cloning, no standalone songs, no API. AI.info Daily (citing OpenAI): https://ai.info/daily/2026-12-26
9. **InclusionAI Ling-3.3-flash** — text+image+video, 1M-token context, higher reported benchmarks than Ling-3.2-flash. AI.info Daily (citing InclusionAI on Hugging Face): https://ai.info/daily/2026-12-26
10. **Agent reliability evidence** — DeepMind MultiVerse top agents ~70% success / roughly 30% failure on everyday delegation tasks, often not asking for missing information; medical chatbot safe-advice adherence fell 96%→17% under patient pushback. Kim Kyung-jin AI Daily Briefing: https://kimkj.com/en/ai-board-en/?mod=document&uid=26100
11. **Guardrail tooling** — AWS Bedrock AgentCore accepts third-party guardrails with allow/deny policy outside agent code; FlashCUA open-source computer-use toolkit (Carnegie Mellon, ~100ms/step on one B300). AI Radar: https://www.jesusprodriguez.com/en/ai/2026-12-26/
12. **Sam Altman** calls for a US federal AI safety agency; **Pope Leo XIV** Christmas AI warning. All Advanced AI / AI Radar (links above).

Summaries are drawn from the cited sources; no new facts are added. Benchmarks and study results are shown as reported.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL Next.js prints (usually http://localhost:3000/ai-accountability-court/ — note the basePath below).

## Build / deployment notes

- Next.js (App Router, TypeScript), static export for GitHub Pages: `output: 'export'`, `basePath: '/ai-accountability-court'`, `trailingSlash: true`, `images: { unoptimized: true }` (see `next.config.mjs`).
- `npm run build` produces the static site in `out/`.
- Photos are remote Unsplash URLs; no local image assets are required.
