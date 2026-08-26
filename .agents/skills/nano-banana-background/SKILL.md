---
name: nano-banana-background
description: Nano Banana pattern for background replacement or removal. Replaces image background while keeping original lighting, reflections, and natural shadows intact. Use when editing subject photo backdrops.
---

# Nano Banana Skill: Replace or Remove Background 🍌

Use this skill when you need to swap, alter, or remove the background of an existing subject image while preserving ambient lighting, light reflections, and realistic drop shadows.

---

## 📝 Prompt Template

```text
Replace the background of [SUBJECT] with [NEW BACKGROUND STYLE], keeping lighting and shadows natural.
```

---

## 🎛️ Parameter Guide

- **`[SUBJECT]`**: The main visual element to preserve (e.g. `the luxury leather hand bag`, `the female portrait model in a denim jacket`, `the sleek electric sports car`).
- **`[NEW BACKGROUND STYLE]`**: The replacement environment (e.g. `a sunlit Scandinavian minimalist living room with oak flooring`, `a neon-lit Tokyo rain-soaked alley at night`, `a soft pastel studio gradient with studio key light`).

---

## 💡 Practical Examples

### Example 1: E-Commerce Product Retouching
> **Prompt:** `Replace the background of the glass perfume bottle with a polished white marble countertop in a sunlit modern bathroom, keeping lighting and shadows natural.`

### Example 2: Portrait Studio Backdrop Swap
> **Prompt:** `Replace the background of the man in the blue suit with a soft-focus editorial office window overlooking a city skyline at dusk, keeping lighting and shadows natural.`

---

## 🔧 Tool Usage (`generate_image`)

```json
{
  "Prompt": "Replace the background of [SUBJECT] with [NEW BACKGROUND STYLE], keeping lighting and shadows natural.",
  "ImageName": "background_replaced_subject",
  "ImagePaths": ["/path/to/original_subject.png"],
  "AspectRatio": "1:1"
}
```
