# FUTURE_PE_02 · UGC Ad Content Pack for Flurry's Bake n Brew

**Future Interns · Prompt Engineering · Task 2: AI Content Marketing using UGC Ads**

A UGC ad campaign for a real dessert café in Manipal & Udupi (India): **5 repeatable video series, 25 hooks, 8 full scripts, platform versions and captions**, all generated with a reusable **8-prompt system**.

### ▶ [Open the interactive Campaign Book](https://preranampkr.github.io/FUTURE_PE_02/) · [Try FlurryMatch](https://preranampkr.github.io/FUTURE_PE_02/app.html)

![Campaign book](screenshots/book-hero.png)

> **Concept work.** This is a student project, not an official Flurry's campaign. All facts (prices, hours, outlets) come from the business's own website; anything unknown is marked **[CONFIRM]** for the owner. Continues the brand world from Task 1: [Pixel Patisserie website](https://preranampkr.github.io/FUTURE_PE_01/).

---

## 1. The brief
| | |
|---|---|
| Business | Flurry's Bake n Brew: dessert café, 2 outlets, since 2019 |
| Hero product | Bento cake, from ₹350, 10 flavours |
| Goal | More WhatsApp orders and café visits from Instagram/YouTube |
| Audiences | Students (main), young professionals, Udupi families |
| Platforms | Instagram Reels & Stories, Facebook feed, YouTube Shorts |

Full brief: [`01_campaign_brief.md`](01_campaign_brief.md)

## 2. The 5 series
| Series | Format | Sample hook |
|---|---|---|
| 🤖 **AI-Designed Cake** (hero) | Prompt → AI design → real cake reveal | "I gave AI one prompt. A real bakery had to make it." |
| ☁️ **Flurry the Intern** | Mockumentary with the website mascot | *(on screen)* "FLURRY THE INTERN · DAY 1" |
| ⏱️ **Bento Speedrun** | Gamer speedrun parody with timer | "Any-percent bento run. Timer starts… now." |
| 🦒 **Wildlife Documentary** | Hushed nature-doc narration | "Here, at 10:47 PM, the student approaches the watering hole." |
| 💘 **Dessert Dating App** | Swipe-app parody ("FlurryMatch") | "I swiped left on everything. Then I saw the bento." |

![Series](screenshots/book-series.png)

## 3. The prompt system
Every prompt follows **R-C-T-C-F-Q** (Role · Context · Task · Constraints · Format · Quality check) and the **H-P-S-P-C** ad formula: **H**ook 0–3 s → **P**roblem → **S**olution → **P**roof (one real fact) → **C**TA.

| # | Prompt | What it does | Output |
|---|---|---|---|
| 00 | [Framework](prompts/00_framework.md) | Structure, ad formula, honesty rules | n/a |
| 01 | [Format Bible](prompts/01_format_bible.md) | Idea → repeatable series (fixed vs variable parts) | [5 format bibles](outputs/01_format_bibles.md) |
| 02 | [Hook Generator](prompts/02_hook_generator.md) | 5 hook types, scored, rewritten if < 4/5 | [25 hooks](outputs/02_hooks.md) |
| 03 | [Script Writer](prompts/03_script_writer.md) | Timed see / read / hear scripts + shot list | [8 scripts](outputs/03_scripts.md) |
| 04 | [Platform Adapter](prompts/04_platform_adapter.md) | One script → Reels, Facebook, Shorts | [Platform versions](outputs/04_platform_versions.md) |
| 05 | [Captions & CTAs](prompts/05_captions_ctas.md) | Captions, Meta ad fields, hashtags, #ad rule | [Captions](outputs/05_captions_ctas.md) |
| 06 | [Authenticity QA](prompts/06_authenticity_qa.md) | Skeptical reviewer: facts, fake reviews, parody safety | [QA: 10 fixes](outputs/06_qa_review.md) |
| 07 | [AI Cake Designer](prompts/07_ai_cake_designer.md) | The on-camera prompt, locked to the real menu | [Episode 1 run](outputs/07_ai_cake_episode1.md) |

**Why these prompt choices?**
- **Many hooks per product:** the first 3 seconds decide most of a short video's performance, so the system produces 5 hook *types* to A/B test instead of one "clever" line.
- **Format bibles, not one-off ads:** a small café can't hire an agency for every Reel. Series with fixed parts let any staff member film episode 8.
- **Sound-off rule:** every hook has on-screen text, because many people watch muted.
- **Separate QA persona:** the writer tends to approve its own work, so a different "skeptical reviewer" role checks it. It caught an unsafe sprint scene, an imitation of a real presenter, a copied app logo and a banned salesy word.
- **Bakeability constraints (Prompt 07):** AI loves impossible cakes, so the prompt is locked to real sizes, real flavours, 3 colours and 1 "wow" element.

## 4. Extras in the Campaign Book
| | |
|---|---|
| ![AI lab](screenshots/book-ai-lab.png) | **AI Cake lab:** replays the Episode 1 prompt run, and builds a ready-to-paste Prompt 07 from any description you type. |
| ![FlurryMatch](screenshots/flurrymatch.png) | **FlurryMatch:** a working mock dating app (real menu & prices) used as the on-screen prop for scripts S7/S8. Matches open WhatsApp with a prefilled message. |
| ![Calendar](screenshots/book-calendar.png) | **30-day posting plan** and a **shoot-it-yourself checklist** for the café team. |

## 5. Authenticity & compliance
- **No fake testimonials.** Scripts use a creator's or staff member's own POV, a character, or clear parody. Real customers appear only with consent, in their own words.
- **Disclosure.** Paid/gifted creator posts use "#ad" + Paid partnership (ASCI influencer guidelines, India).
- **Facts only from the brief;** unknowns are marked [CONFIRM].
- **Original parody:** original narrator voice, original app name/UI, no copied branding.

**Open questions for the owner:** AI-designed cake pricing, same-day bento pickup, filming permission, Flurry cut-out/plush, who answers DMs, custom-cake notice period.

## 6. Repo structure
```
01_campaign_brief.md      brief + audiences + rules
prompts/                  00–07 prompt templates
outputs/                  what each prompt produced
docs/                     campaign book (index.html), FlurryMatch (app.html), pixel.js
instagram/                carousel slides + caption for the mandatory post
screenshots/
```

## 7. Tools
Claude (prompt design & generation) · HTML/CSS/JS (campaign book, FlurryMatch, shared pixel-sprite engine from Task 1) · Playwright (testing & screenshots) · GitHub Pages.

---
Made by **Prerana** · Future Interns Prompt Engineering internship · #futureinterns
