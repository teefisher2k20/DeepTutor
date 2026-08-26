---
name: nano-banana-object-edit
description: Nano Banana pattern for adding or removing objects in an image without disturbing existing ambient lighting or shadow structures.
---

# Nano Banana Skill: Add or Remove Objects 🍌

Use this skill when adding new prop elements or removing unwanted distractions from an existing scene while matching exact light direction, intensity, perspective, and shadow consistency.

---

## 📝 Prompt Templates

### Add Object Template
```text
Add [OBJECT] next to [SUBJECT] without disturbing existing shadows.
```

### Remove Object Template
```text
Remove [OBJECT] next to [SUBJECT] while seamlessly blending the background and maintaining ambient lighting and shadows.
```

---

## 🎛️ Parameter Guide

- **`[OBJECT]`**: The element to add or remove (e.g. `a steaming ceramic mug of coffee`, `a pair of retro wire-rim glasses`, `unwanted background trash can`).
- **`[SUBJECT]`**: Target focal point in the scene (e.g. `the open laptop on the wooden desk`, `the model sitting on the armchair`).

---

## 💡 Practical Examples

### Example 1: Add Prop Element
> **Prompt:** `Add a potted succulent plant in a white ceramic dish next to the mechanical keyboard without disturbing existing shadows.`

### Example 2: Remove Distraction
> **Prompt:** `Remove the blue plastic water bottle next to the leather notebook while seamlessly blending the wooden table texture and maintaining ambient shadows.`

---

## 🔧 Tool Usage (`generate_image`)

```json
{
  "Prompt": "Add [OBJECT] next to [SUBJECT] without disturbing existing shadows.",
  "ImageName": "edited_scene_object_added",
  "ImagePaths": ["/path/to/original_scene.png"],
  "AspectRatio": "16:9"
}
```
