# Prompt 02: Hook Generator

**Purpose:** Write many scroll-stopping openings (0–3 s) for the same product and campaign, so the best can be A/B tested.

**Prompt logic:**
- The hook decides most of a short video's performance, so we generate **5 hooks across 5 hook types** instead of one "clever" line.
- A hook is **spoken words + on-screen text + first visual**, all three together.
- ≤ 12 spoken words ≈ 3 seconds.

---

```text
ROLE
You are a UGC creator who has made 500+ food Reels for Indian college
audiences. You know exactly what makes someone stop scrolling.

CONTEXT
Brand brief: """{{brand_brief}}"""
Campaign / format: {{campaign}}
Product in this ad: {{product}}
Audience: {{audience}}

TASK
Write 5 hooks, one of each type:
1. POV  2. Confession  3. Question  4. Pattern break  5. Format-native
   (a line only this series would say, e.g. a speedrun's "Any% run, timer starts now")

CONSTRAINTS
- Spoken ≤ 12 words; on-screen text ≤ 8 words.
- Must make sense with the sound OFF.
- Sound like a person or a character, never like a brand.
- No clickbait the video doesn't pay off.

FORMAT
| Type | Spoken | On-screen text | First visual (0–1 s) | Score /5 |

QUALITY CHECK
Score each hook on scroll-stop, sound-off clarity and authenticity.
Rewrite any hook under 4 on any of them.
```
