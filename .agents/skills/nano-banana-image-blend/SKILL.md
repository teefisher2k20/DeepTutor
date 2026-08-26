---
name: nano-banana-image-blend
description: Nano Banana pattern for seamlessly combining and blending multiple images into a composite visual with matching lighting and shadows.
---

# Nano Banana Skill: Combine Multiple Images 🍌

Use this skill when merging elements from two or more source images into a single cohesive composite layout with aligned illumination, edge interaction, and realistic shadow projection.

---

## 📝 Prompt Template

```text
Blend [IMAGE 1] and [IMAGE 2] into a [STYLE / PURPOSE] composite with seamless lighting and shadows.
```

---

## 🎛️ Parameter Guide

- **`[IMAGE 1]`**: Primary foreground subject, hero product, or person.
- **`[IMAGE 2]`**: Background environment, dramatic sky, landscape, or texture overlay.
- **`[STYLE / PURPOSE]`**: Composite aesthetic (e.g. `cinematic movie poster key art`, `fantasy surrealism double exposure`, `high-impact commercial advertisement layout`).

---

## 💡 Practical Examples

### Example 1: Commercial Product & Landscape Blend
> **Prompt:** `Blend the luxury wristwatch photo and the rugged mountain peak photo into a sleek high-impact commercial print ad composite with seamless directional sunlight and realistic contact shadows.`

### Example 2: Movie Poster Composite
> **Prompt:** `Blend the portrait of the knight and the stormy castle backdrop into a cinematic dark fantasy movie poster composite with seamless atmospheric lighting and dramatic edge shadows.`

---

## 🔧 Tool Usage (`generate_image`)

```json
{
  "Prompt": "Blend [IMAGE 1] and [IMAGE 2] into a [STYLE / PURPOSE] composite with seamless lighting and shadows.",
  "ImageName": "blended_composite_render",
  "ImagePaths": [
    "/path/to/image1_foreground.png",
    "/path/to/image2_background.png"
  ],
  "AspectRatio": "16:9"
}
```
