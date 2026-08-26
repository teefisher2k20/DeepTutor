---
name: nano-banana-style-transfer
description: Nano Banana pattern for applying specific visual photography styles, tones, camera specs, and depth of field. Use for aesthetic photography transformations.
---

# Nano Banana Skill: Apply Specific Visual Styles 🍌

Use this skill to apply distinct photography art directions, camera characteristics, color palettes, and optical depth effects to any subject.

---

## 📝 Prompt Template

```text
Style [SUBJECT] as a [PHOTOGRAPHY STYLE] photo with [TONE / VIBE], [CAMERA TYPE], and [DEPTH OF FIELD].
```

---

## 🎛️ Parameter Guide

- **`[SUBJECT]`**: Target scene or subject (e.g. `a coastal lighthouse perched on cliff rocks`, `a vintage motorcycle parked outside a diner`).
- **`[PHOTOGRAPHY STYLE]`**: Photography genre (e.g. `1970s analog 35mm film editorial`, `high-contrast documentary street photography`, `ethereal moody Vogue fashion editorial`).
- **`[TONE / VIBE]`**: Color palette & atmosphere (e.g. `warm golden hour glow with nostalgic amber tones`, `cool blue hour shadows with dramatic contrast`).
- **`[CAMERA TYPE]`**: Lens & body emulation (e.g. `35mm Leica M6 with Kodachrome 64 grain`, `Hasselblad H6D medium format`, `85mm f/1.2 prime portrait lens`).
- **`[DEPTH OF FIELD]`**: Focus characteristics (e.g. `ultra-shallow depth of field with buttery background bokeh`, `tack-sharp edge-to-edge focus`).

---

## 💡 Practical Examples

### Example 1: Vintage Film Style
> **Prompt:** `Style a red classic sports car as a 1970s analog film photo with warm sun-drenched Kodachrome tones, 35mm Leica M6 camera aesthetic, and soft optical depth of field.`

### Example 2: High-Fashion Editorial
> **Prompt:** `Style a female model in a silk trench coat as a high-fashion Vogue editorial photo with cool moody contrast, Hasselblad medium format camera clarity, and shallow background bokeh.`

---

## 🔧 Tool Usage (`generate_image`)

```json
{
  "Prompt": "Style [SUBJECT] as a [PHOTOGRAPHY STYLE] photo with [TONE / VIBE], [CAMERA TYPE], and [DEPTH OF FIELD].",
  "ImageName": "visual_style_render",
  "AspectRatio": "3:2"
}
```
