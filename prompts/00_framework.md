# UGC Prompt Framework

Every prompt uses the Task 1 structure **R-C-T-C-F-Q** (Role, Context, Task, Constraints, Format, Quality check), plus a UGC ad formula and a **series** layer, because all 5 campaigns are repeatable formats rather than one-off ads.

## The ad formula: H-P-S-P-C
| Beat | 30 s ad | Job |
|---|---|---|
| **H**ook | 0–3 s | Stop the scroll: one person, one moment. Must work with sound OFF. |
| **P**roblem / setup | 3–8 s | The relatable situation or the format's premise |
| **S**olution | 8–18 s | The product appears *in use*, inside the story |
| **P**roof | 18–24 s | One real, checkable fact (₹350, open till 11, since 2019, 10 flavours) |
| **C**TA | 24–30 s | One action: WhatsApp the order / walk in before 11 / follow for episode 2 |

## The series layer
Each campaign has a **format bible** so anyone can make episode 7 without the original creator:
- **Fixed parts** (same every episode): opening line, graphic style, sign-off, sound
- **Variable parts** (change every episode): the product, the situation, the joke
- **Episode generator**: a prompt that fills in the variables

## What makes it UGC
Vertical 9:16 · handheld phone · natural light · real places · first person · imperfect, spoken language · burned-in captions · product shown inside a moment, never on a white background.

## Pipeline
```
01 Concept → Format Bible ─→ 02 Hook Generator ─→ 03 Script Writer ─→ 04 Platform Adapter
                                                             ├→ 05 Captions & CTAs
                                                             └→ 06 Authenticity QA → final pack
07 AI Cake Designer (campaign-specific prompt used ON CAMERA in Campaign 1)
```

## Shared variables
`{{brand_brief}}` · `{{campaign}}` · `{{product}}` · `{{audience}}` · `{{platform}}` · `{{creator_type}}` · `{{length}}` · `{{cta_action}}` · `{{episode_variable}}`

## Global rules (in every prompt)
1. No fake testimonials. Write for a creator or staff POV, a character, or clear parody.
2. Use only facts from the brief. Unknowns → `[CONFIRM: …]`.
3. Banned ad voice: "indulge", "elevate", "look no further", "mouth-watering", "irresistible", "best in town", "limited time only".
4. Paid or gifted creator content carries a disclosure.
5. Parody styles must be original: never copy a real person's voice, catchphrases or a real app's branding.
