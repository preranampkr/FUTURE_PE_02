# FUTURE_PE_02 · UGC Ad Content Pack for Flurry's Bake n Brew

**Future Interns · Prompt Engineering · Task 2: AI Content Marketing using UGC Ads**

**8 real-voice UGC ads** for a real dessert café in Manipal & Udupi (India), written for real customers and student creators to film on their own phones. Each ad runs **problem → solution → CTA** and comes with a Reels/Shorts script, a 3-frame Instagram Story, a YouTube Shorts note, 3 hooks, a CTA and a caption. All of it comes from one reusable prompt ([Prompt 08](prompts/08_real_voice_ugc.md)).

### ▶ [Open the UGC ad pack](https://preranampkr.github.io/FUTURE_PE_02/) · [Full pack (Markdown)](outputs/11_ugc_pack.md) · [The prompt](prompts/08_real_voice_ugc.md) · [Bonus: 5 comedy series](https://preranampkr.github.io/FUTURE_PE_02/season1.html)

![UGC ad pack](screenshots/ugc-home.png)

> **Student concept.** Not affiliated with or approved by Flurry's Bake n Brew. All facts (prices, hours, outlets) come from the café's own website (Dec 2026); anything not on the website is marked **[CONFIRM]** and has a fallback line that is already true. No fake reviews: every opinion in a script is a `[slot]` the person filming fills in their own words. Continues the brand world from Task 1: [Pixel Patisserie website](https://preranampkr.github.io/FUTURE_PE_01/).

---

## The 8 UGC ads (main deliverable)
| # | Ad | Who films | Length | Goal |
|---|---|---|---|---|
| 1 | 🎂 Roommate's birthday is tonight and I have ₹400 | Student, hostel room, selfie | 25 s | WhatsApp bento orders |
| 2 | 🍰 I don't like cake. My friend made me try this. | Two friends at a café table | 20 s | Café visits (cheesecake) |
| 3 | 🪙 Rating everything I got with ₹500 | Student creator, top-down shots | 30 s | Café visits (menu range) |
| 4 | 🌙 10 PM, exam week, one tea | Student, voiceover at night | 20 s | Late visits (open till 11) |
| 5 | 👨‍👩‍👧 Ordering my daughter's birthday cake, start to finish | Parent in Udupi, screen recording | 30 s | Custom / 1 kg cake orders |
| 6 | 📍 First time at Flurry's? Things I'd tell you | Regular customer, inside the café | 25 s | First visits |
| 7 | 📦 Quiet bento unboxing | Anyone, no talking (ASMR style) | 15 s | Bento orders |
| 8 | 📱 My best friend is in Manipal. I'm not. | Friend in another city, video call | 25 s | Orders for friends in Manipal |

**What's in each ad:** problem / solution / CTA · 3 hooks · a timed script (shot, what they say, on-screen text) · a 3-frame Instagram Story · a YouTube Shorts note · a caption with hashtags · [CONFIRM] items for the owner · a filming tip. Plus a **24-hook bank**, a **CTA bank** and one list of everything the owner needs to confirm.

![One ad](screenshots/ugc-ad.png)

**How the pack was made:** I reviewed two sample scripts for tone, approved them, and the other six were written to match with Prompt 08. The scripts live in one data file ([`docs/data/ugc.js`](docs/data/ugc.js)) that drives both the web page and the Markdown pack ([`tools/export_ugc.js`](tools/export_ugc.js)).

**Why "real-voice" UGC:** the brief asks for content that sounds like honest customer opinions. So the prompt's key rule is that **the AI may not write ratings, reactions or compliments**: it leaves a yellow slot like `[honest verdict, whatever it is]`. The script gives the structure and the facts; the person filming gives the opinions.

---

# Bonus: 5 comedy series

Before the real-voice pack, I built a season of comedy UGC formats with the same brand. It's kept as a bonus: [season1.html](https://preranampkr.github.io/FUTURE_PE_02/season1.html).

![Season 1 animatics](screenshots/season1-reel.gif)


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

## 3. The 2-minute tour
The [comedy-series page](https://preranampkr.github.io/FUTURE_PE_02/season1.html) is written for the café owner: a phone plays the episodes Reels-style (tap a channel or swipe to switch series), then *how it works in 3 steps*, the 5 series as cards that preview on hover, a sample posting week, and exactly what Flurry's needs to do. **Flurry, the pixel mascot, is a live guide** on every main page: it hops, blinks and explains each section as you scroll (tap-to-talk on phones). The original long-form campaign book is still there as [`book.html`](https://preranampkr.github.io/FUTURE_PE_02/book.html).

## 3b. Season 1, in depth
| | What it is | Link |
|---|---|---|
| 🎬 **40 animatics** | Every episode as a moving 9:16 pixel storyboard with timed captions, characters, speedrun timers, chat screens and 8-bit sound. Exported as real MP4s, so the team can *watch* an ad before filming it. | [Watch](https://preranampkr.github.io/FUTURE_PE_02/watch.html) · [`docs/media/`](docs/media) |
| 📺 **5 series pages** | Format bible, cast & props, risks, owner questions, 5 hooks, and all 8 episodes with video, full beat-by-beat script, CTA and caption. | [AI Cake](https://preranampkr.github.io/FUTURE_PE_02/series.html?s=ai) · [Intern](https://preranampkr.github.io/FUTURE_PE_02/series.html?s=intern) · [Speedrun](https://preranampkr.github.io/FUTURE_PE_02/series.html?s=speed) · [Wild Doc](https://preranampkr.github.io/FUTURE_PE_02/series.html?s=doc) · [FlurryMatch](https://preranampkr.github.io/FUTURE_PE_02/series.html?s=match) |
| 📜 **All 40 scripts** | One data file drives the scripts, the player and the export. | [`outputs/08_all_episodes.md`](outputs/08_all_episodes.md) · [`docs/data/episodes.js`](docs/data/episodes.js) |
| 🎒 **Filming kit** | 43 transparent 1080×1920 overlays (intern day cards, documentary title cards, speedrun splits & stamps, IT'S A MATCH…), 5 end cards, a printable Flurry cut-out. | [Kit](https://preranampkr.github.io/FUTURE_PE_02/assets.html) |
| ⚙ **Creator tools** | On-set speedrun timer (green-screen mode, splits, PB detection) and a hook generator built from Prompt 02's templates with word-limit checks. | [Tools](https://preranampkr.github.io/FUTURE_PE_02/tools.html) |
| 💘 **FlurryMatch** | Working dessert dating app, 14 real menu profiles; matches open WhatsApp with a prefilled message. | [App](https://preranampkr.github.io/FUTURE_PE_02/app.html) |
| 🤖 **AI cake runs** | Prompt 07 run for 5 people, each with a baker's spec sheet and an image-generation prompt. | [`07`](outputs/07_ai_cake_episode1.md) · [`09`](outputs/09_ai_cake_runs.md) |

**How the animatics are made:** [`docs/animatic.js`](docs/animatic.js) is a small deterministic engine: `seek(t)` draws the exact frame for any time, so [`tools/render_animatics.js`](tools/render_animatics.js) can step through each episode with Playwright at 15 fps and mux it with a synthesized chiptune track using ffmpeg. [`tools/make_assets.js`](tools/make_assets.js) builds the overlay pack the same way.

## 4. The prompt system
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
| 07 | [AI Cake Designer](prompts/07_ai_cake_designer.md) | The on-camera prompt, locked to the real menu | [Ep 1 run](outputs/07_ai_cake_episode1.md) · [4 more runs](outputs/09_ai_cake_runs.md) |
| **08** | [**Real-Voice UGC Writer**](prompts/08_real_voice_ugc.md) | **Situation → honest UGC ad; opinions left as slots** | [**8 UGC ads**](outputs/11_ugc_pack.md) |
| n/a | Episode expansion | Format bibles (01) → full scripts (03) for all 8 episodes per series | [All 40 episodes](outputs/08_all_episodes.md) |

**Why these prompt choices?**
- **Many hooks per product:** the first 3 seconds decide most of a short video's performance, so the system produces 5 hook *types* to A/B test instead of one "clever" line.
- **Format bibles, not one-off ads:** a small café can't hire an agency for every Reel. Series with fixed parts let any staff member film episode 8.
- **Sound-off rule:** every hook has on-screen text, because many people watch muted.
- **Separate QA persona:** the writer tends to approve its own work, so a different "skeptical reviewer" role checks it. It caught an unsafe sprint scene, an imitation of a real presenter, a copied app logo and a banned salesy word.
- **Bakeability constraints (Prompt 07):** AI loves impossible cakes, so the prompt is locked to real sizes, real flavours, 3 colours and 1 "wow" element.

## 5. Extras in the Campaign Book
| | |
|---|---|
| ![AI lab](screenshots/book-ai-lab.png) | **AI Cake lab:** replays the Episode 1 prompt run, and builds a ready-to-paste Prompt 07 from any description you type. |
| ![FlurryMatch](screenshots/flurrymatch.png) | **FlurryMatch:** a working mock dating app (real menu & prices) used as the on-screen prop for scripts S7/S8. Matches open WhatsApp with a prefilled message. |
| ![Calendar](screenshots/book-calendar.png) | **30-day posting plan** and a **shoot-it-yourself checklist** for the café team. |

## 6. Authenticity & compliance
- **No fake testimonials.** Scripts use a creator's or staff member's own POV, a character, or clear parody. Real customers appear only with consent, in their own words.
- **Disclosure.** Paid/gifted creator posts use "#ad" + Paid partnership (ASCI influencer guidelines, India).
- **Facts only from the brief;** unknowns are marked [CONFIRM]. Every price was re-checked against the menu in the rebuild, which caught one error (the Biscoff Cheesecake bento is ₹450, not ₹350).
- **Original parody:** original narrator voice, original app name/UI, no copied branding.

**Open questions for the owner:** AI-designed cake pricing, same-day bento pickup, filming permission, Flurry cut-out/plush, who answers DMs, custom-cake notice period.

## 7. Repo structure
```
01_campaign_brief.md      brief + audiences + rules
prompts/                  00–08 prompt templates (08 = real-voice UGC)
outputs/                  what each prompt produced
docs/                     UGC ad pack (index.html), comedy series (season1.html), campaign book (book.html), watch.html, series.html, assets.html, tools.html, app.html
docs/data/ugc.js          the 8 UGC ads (drives index.html and outputs/11_ugc_pack.md)
docs/data/episodes.js     all 40 comedy episodes
docs/animatic.js          animatic engine · docs/media/ 40 MP4s · docs/assets/ filming kit
tools/                    export_ugc.js · render_animatics.js · make_assets.js · export_episodes.js
instagram/                carousel slides + caption for the mandatory post
screenshots/
```

## 8. Tools
Claude (prompt design & generation) · HTML/CSS/JS (campaign book, animatic engine, FlurryMatch, tools, shared pixel-sprite engine from Task 1) · Playwright (frame rendering, testing, screenshots) · ffmpeg (MP4/GIF) · GitHub Pages.

---
Made by **Prerana** · Future Interns Prompt Engineering internship · #futureinterns
