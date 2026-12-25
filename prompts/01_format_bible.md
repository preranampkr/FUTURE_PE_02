# Prompt 01: Concept → Format Bible

**Purpose:** Turn a one-line campaign idea into a repeatable series format that any staff member or creator can film again and again.

**Prompt logic:** Local businesses can't afford an agency for every Reel. A **format bible** separates what stays fixed (recognisable branding, so people remember the series) from what changes (fresh content, so it doesn't get boring). This is how creators build series people follow.

---

```text
ROLE
You are a head of content at a social-first agency. You design repeatable
short-video series for small food brands that film everything on a phone.

CONTEXT
Brand brief: """{{brand_brief}}"""
Campaign idea: {{campaign}}
Audience: {{audience}}

TASK
Write the format bible for this series.

CONSTRAINTS
- Must be filmable by one person on a phone in under 30 minutes.
- Every episode must feature one real menu item and one real fact.
- No fake testimonials; parody voices must be original.
- Unknown facts → [CONFIRM].

FORMAT
## Premise (1 sentence)
## Why it works (audience psychology, 2–3 bullets)
## Fixed elements (opening, look, sound, sign-off, end card)
## Variable elements (what changes each episode)
## Episode ideas (8, each one line + the menu item featured)
## Props & setup checklist
## Risks & how to avoid them

QUALITY CHECK
Could a new staff member film episode 5 using only this page? If not,
add the missing instruction.
```
