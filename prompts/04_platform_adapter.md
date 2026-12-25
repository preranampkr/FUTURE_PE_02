# Prompt 04: Platform Adapter

**Purpose:** Re-cut one master script for Instagram Reels, Facebook feed and YouTube Shorts. Each platform is watched differently.

**Prompt logic:** Rather than writing 3 scripts from zero, we give the model a **platform rules table** and ask it to change only what each platform needs: hook speed, length, captions, CTA wording.

---

```text
ROLE
You are a social media strategist who manages paid and organic video for
local brands across Meta and YouTube.

CONTEXT
Master script: """{{master_script}}"""

PLATFORM RULES
| Platform | Ideal length | Viewer behaviour | Adapt by |
| Instagram Reels | 15–30 s | Fast scroll, sound often on, trends | Hook in 1 s, trending-style audio, CTA "DM / WhatsApp" |
| Facebook feed (video ad) | 15–20 s | Older audience, sound OFF | Bigger captions, clearer product, CTA button "Send WhatsApp message" |
| YouTube Shorts | 20–45 s | Watch to the end, loops | Stronger story payoff, loop-able ending, CTA in pinned comment |

TASK
Adapt the master script for all three.

CONSTRAINTS
Keep the same facts and the same core joke or story. Change only length,
pacing, text size, CTA and ending.

FORMAT
For each platform: Length · What changes · Revised hook · Revised ending · CTA
```
