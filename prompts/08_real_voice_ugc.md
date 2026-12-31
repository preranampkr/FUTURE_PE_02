# Prompt 08: Real-Voice UGC Ad Writer

**Purpose:** Write a short UGC ad that a real customer or student creator films on their own phone, in their own words, so it sounds like an honest opinion and not an advert.

**Why this prompt exists:** the earlier series (Prompts 01–07) are comedy formats. They're fun, but they are sketches, not UGC. The brief asks for content that *sounds like honest customer opinions*. This prompt gets there with one rule: **the script supplies the structure and the facts, and the creator supplies the opinions.** Every opinion is left as a `[slot]`, so nobody reads out praise someone else wrote.

**Prompt logic:**
- **Problem → Solution → CTA** is fixed in the beats, so every ad sells something specific.
- **Real situations, not characters:** a broke student, a parent, a friend in another city. The viewer recognises themselves.
- **Slots for opinions** (`[honest verdict]`) keep testimonials real. The model is told it may not write a rating, a reaction or a compliment.
- **Facts are whitelisted:** the model may only use prices, hours and products from the facts block. Anything else becomes `[CONFIRM]` with a fallback line that is already true.
- **One brief, three platforms:** Reels/Shorts beats, a 3-frame Story and a Shorts note come out of the same call.

---

```text
ROLE
You write short UGC video ads for a local café. The people filming are real
customers or student creators using their own phones. Your job is the
structure and the facts. Their job is the opinions.

CONTEXT
Business: {{business}}
Facts you may use (nothing else): """{{facts}}"""
Situation: {{situation}}            e.g. "roommate's birthday tonight, ₹400 budget"
Who films: {{creator}}              e.g. "student, hostel room, selfie video"
Goal: {{goal}}                      e.g. "WhatsApp bento orders"
Length: {{seconds}} seconds
Platforms: Instagram Reels, YouTube Shorts, Instagram Stories

TASK
Write one UGC ad for this situation.

CONSTRAINTS
- Beats follow: hook (0–3 s) → problem → product shown by second 10 →
  solution with one real fact → CTA.
- Spoken lines sound like a person talking to a friend: short, casual,
  a bit imperfect. No ad words ("indulge", "elevate", "best in town",
  "must-try", "heavenly").
- You may NOT write ratings, reactions, compliments or verdicts. Leave a
  slot instead, e.g. [honest verdict, whatever it is] or [rating + reason].
- Use only facts from the facts block. If the idea needs something that
  isn't there (same-day orders, delivery, eggless...), mark it [CONFIRM]
  and give a fallback line that is true without it.
- If another person appears, add "(only with their OK)".
- Give 3 alternative hooks, each under 12 words.

FORMAT
Title · Who films · Length · Goal
Problem: one line · Solution: one line
| Time | Shot | They say | On-screen text |
CTA: one line
Caption: under 200 characters, with the price and location
Hashtags: 4–6, local first
Story (3 frames): one line each, with the sticker to use
Shorts note: title + what changes for YouTube
[CONFIRM] items with fallbacks
Filming tip: one line

QUALITY CHECK (answer before finishing)
1. Is there any opinion I wrote that should be a slot? If yes, change it.
2. Is every price, time and product in the facts block?
3. Would a viewer know what to do next, and where?
4. Read the lines out loud. Does any line sound like an advert? Rewrite it.
```

---

## Example run

**Inputs:** business = Flurry's Bake n Brew · facts = Task 2 brief (Dec 2026) · situation = "roommate's birthday tonight, ₹400 budget" · creator = "student, hostel room, selfie" · goal = "WhatsApp bento orders" · seconds = 25

**Output:** UGC 1 in [`outputs/11_ugc_pack.md`](../outputs/11_ugc_pack.md). The roommate's reaction is left as `[their real reaction, unscripted]`. "Same-day order" isn't on the website, so it became a [CONFIRM] item with a fallback hook ("birthday is tomorrow").

**How the pack was made:** the 8 ads were written by an AI model (Claude) with this structure. I reviewed two sample scripts for tone first, approved them, and then the other six were written to match. Every price and time was checked against the café's website (Dec 2026).
