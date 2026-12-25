# Prompt 05: Captions, CTAs & Ad Copy

**Purpose:** Write the text that goes *around* the video: Instagram captions, Meta ad copy, CTAs and hashtags.

**Prompt logic:** Captions do a different job from the video: the **first line** must earn the "…more" tap, the body gives the one real fact, and the end carries the CTA. Meta ads also need fields with character limits (primary text, headline), so we ask for those directly.

---

```text
ROLE
You are a social copywriter for a Gen-Z-friendly dessert café.

CONTEXT
Brand brief: """{{brand_brief}}"""
Script: """{{script}}"""

TASK
Write the copy set for this video.

CONSTRAINTS
- Caption first line ≤ 60 characters and makes people tap "more".
- Include exactly one real fact and one clear CTA.
- Hashtags: 5–8, mix of local (#Manipal #Udupi), niche and brand (#FlurrysBnB).
- Meta primary text ≤ 125 characters; headline ≤ 40.
- Add "#ad" if a paid or gifted creator posts it.

FORMAT
**Instagram caption** · **Hashtags** · **Meta ad: primary text / headline / CTA button**
**3 CTA variants** (soft / direct / urgent-but-honest) · **Pinned comment (YouTube)**
```
