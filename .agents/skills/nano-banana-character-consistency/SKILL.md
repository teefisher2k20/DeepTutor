---
name: nano-banana-character-consistency
description: Nano Banana pattern for maintaining subject identity, face structure, and character consistency across multiple generated scenes and angles.
---

# Nano Banana Skill: Maintain Character Consistency 🍌

Use this skill when generating storyboards, graphic novels, brand mascot campaigns, or multi-frame character sequences where facial structure and identity must stay uniform across varied settings.

---

## 📝 Prompt Template

```text
Keep the identity of [SUBJECT] consistent across [NUMBER] images in [DIFFERENT SCENES].
```

---

## 🎛️ Parameter Guide

- **`[SUBJECT]`**: Character identity profile (e.g. `the athletic 25-year-old female explorer with curly auburn hair and green eyes`, `the sci-fi detective with silver hair and a cybernetic eye`).
- **`[NUMBER]`**: Quantity of images/panels in the set (e.g. `3`, `4`, `5`).
- **`[DIFFERENT SCENES]`**: List of distinct locations/actions (e.g. `a bustling rainy Tokyo crosswalk, a quiet sunlit library corner, and a futuristic train interior`).

---

## 💡 Practical Examples

### Example 1: Storyboard Sequence
> **Prompt:** `Keep the identity of the young male archaeologist with dark hair and a canvas jacket consistent across 4 images in: 1) examining an ancient map in a candlelit study, 2) hiking through a mist-covered jungle, 3) standing at the mouth of a stone cavern, 4) holding a glowing crystal artifact.`

### Example 2: Brand Mascot Series
> **Prompt:** `Keep the identity of the friendly 3D animated blue robot mascot consistent across 3 images in: 1) waving from behind a laptop desk, 2) holding a magnifying glass inspecting code, 3) celebrating with confetti.`

---

## 🔧 Tool Usage (`generate_image`)

```json
{
  "Prompt": "Keep the identity of [SUBJECT] consistent across [NUMBER] images in [DIFFERENT SCENES].",
  "ImageName": "consistent_character_panel_series",
  "AspectRatio": "16:9"
}
```
