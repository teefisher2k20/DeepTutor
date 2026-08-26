---
name: nano-banana-outfit-swap
description: Nano Banana pattern for swapping outfits, fashion styles, or accessories while maintaining original realistic body proportions and posture.
---

# Nano Banana Skill: Swap Outfits or Accessories 🍌

Use this skill to modify wardrobe elements, fashion apparel, or accessories on a model while preserving physical anatomy, posture, and facial identity.

---

## 📝 Prompt Template

```text
Change the outfit of [SUBJECT] to a [CLOTHING STYLE] while maintaining realistic body proportions.
```

---

## 🎛️ Parameter Guide

- **`[SUBJECT]`**: Model or character (e.g. `the male model standing in the urban alleyway`, `the female portrait subject posing in the studio`).
- **`[CLOTHING STYLE]`**: Target wardrobe description (e.g. `tailored Italian double-breasted charcoal wool suit`, `oversized minimalist beige trench coat over a white tee`, `futuristic techwear jacket with tactical straps`).

---

## 💡 Practical Examples

### Example 1: Virtual Lookbook Try-On
> **Prompt:** `Change the outfit of the female model to a sleek black velvet evening gown with silver drop earrings while maintaining realistic body proportions.`

### Example 2: Streetwear Fashion Swap
> **Prompt:** `Change the outfit of the man to an oversized vintage graphic hoodie and distressed selvedge denim jeans while maintaining realistic body proportions.`

---

## 🔧 Tool Usage (`generate_image`)

```json
{
  "Prompt": "Change the outfit of [SUBJECT] to a [CLOTHING STYLE] while maintaining realistic body proportions.",
  "ImageName": "outfit_swapped_subject",
  "ImagePaths": ["/path/to/original_model.png"],
  "AspectRatio": "3:4"
}
```
