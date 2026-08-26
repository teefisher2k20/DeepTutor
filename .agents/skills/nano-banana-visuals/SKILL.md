---
name: nano-banana-visuals
description: Master Nano Banana visual generation and prompt engineering suite. Generate, edit, style, composite, and enhance images using 10 standard Nano Banana prompt templates (Background Replacement, Product Mockups, Object Add/Remove, Nano Figurines, Style Transfer, Ultra-Realistic Headshots, Outfit Swaps, Character Consistency, Detail Enhancement, Multi-Image Blending).
---

# Nano Banana Visual Generation & Prompt Engineering Suite 🍌

The **Nano Banana Cheat Sheet** standardizes 10 precise prompt formulas for AI image generation, image editing, style transfer, product photography, and multi-image compositing.

---

## Quick Reference Matrix

| Category | Goal | Nano Banana Prompt Formula |
| :--- | :--- | :--- |
| **1. Background** | Replace or Remove Background | `Replace the background of [SUBJECT] with [NEW BACKGROUND STYLE], keeping lighting and shadows natural.` |
| **2. Mockup** | Create High-End Product Mockups | `Turn [PRODUCT] into a [STYLE] mockup on a [BACKGROUND TYPE] with [LIGHTING STYLE].` |
| **3. Object Edit** | Add or Remove Objects | `Add [OBJECT] next to [SUBJECT] without disturbing existing shadows.` |
| **4. Figurine** | Generate Viral Nano Figurines | `Turn [SUBJECT] into a tiny hyper-realistic figurine placed on [SURFACE] with [LIGHTING STYLE].` |
| **5. Visual Style** | Apply Specific Visual Styles | `Style [SUBJECT] as a [PHOTOGRAPHY STYLE] photo with [TONE / VIBE], [CAMERA TYPE], and [DEPTH OF FIELD].` |
| **6. Headshot** | Ultra-Realistic Headshots | `Create a professional headshot of [PERSON] with [LIGHTING STYLE], [CAMERA ANGLE], and [EXPRESSION].` |
| **7. Outfit Swap** | Swap Outfits or Accessories | `Change the outfit of [SUBJECT] to a [CLOTHING STYLE] while maintaining realistic body proportions.` |
| **8. Character** | Maintain Character Consistency | `Keep the identity of [SUBJECT] consistent across [NUMBER] images in [DIFFERENT SCENES].` |
| **9. Details** | Enhance Details & Colors | `Enhance the colors, boost vibrance, sharpen details, and balance tones of [SUBJECT] while preserving natural textures.` |
| **10. Composite** | Combine Multiple Images | `Blend [IMAGE 1] and [IMAGE 2] into a [STYLE / PURPOSE] composite with seamless lighting and shadows.` |

---

## Detailed Prompt Templates & Parameters

### 1. Replace or Remove Background
- **Formula:** `Replace the background of [SUBJECT] with [NEW BACKGROUND STYLE], keeping lighting and shadows natural.`
- **Key Parameters:**
  - `[SUBJECT]`: Main focal element or person.
  - `[NEW BACKGROUND STYLE]`: Minimalist studio gradient, sunlit outdoor meadow, neon cyberpunk city, luxury marble interior.
- **Tool Integration:** Pass reference image path in `ImagePaths` and specify `Prompt`.

### 2. Create High-End Product Mockups
- **Formula:** `Turn [PRODUCT] into a [STYLE] mockup on a [BACKGROUND TYPE] with [LIGHTING STYLE].`
- **Key Parameters:**
  - `[PRODUCT]`: Skincare glass bottle, wireless earbuds, artisan coffee bean bag.
  - `[STYLE]`: Scandinavian minimalist, dark moody luxury, pastel aesthetic.
  - `[BACKGROUND TYPE]`: Raw concrete podium, satin silk backdrop, polished granite.
  - `[LIGHTING STYLE]`: Soft diffused daylight, sharp rim light, dramatic chiaroscuro.

### 3. Add or Remove Objects
- **Formula (Add):** `Add [OBJECT] next to [SUBJECT] without disturbing existing shadows.`
- **Formula (Remove):** `Remove [OBJECT] next to [SUBJECT] while seamlessly filling the background and matching existing lighting.`
- **Key Parameters:**
  - `[OBJECT]`: A steaming ceramic espresso cup, vintage leather journal, monstera leaf.
  - `[SUBJECT]`: Laptop on desk, portrait model, dining table setting.

### 4. Generate Viral Nano Figurines
- **Formula:** `Turn [SUBJECT] into a tiny hyper-realistic figurine placed on [SURFACE] with [LIGHTING STYLE].`
- **Key Parameters:**
  - `[SUBJECT]`: Cyberpunk street racer, cute golden retriever, astronaut, anime hero.
  - `[SURFACE]`: Wooden office desk, glossy obsidian block, mechanical keyboard.
  - `[LIGHTING STYLE]`: Warm desk lamp macro focus, soft LED strip light, tilt-shift lens glow.

### 5. Apply Specific Visual Styles
- **Formula:** `Style [SUBJECT] as a [PHOTOGRAPHY STYLE] photo with [TONE / VIBE], [CAMERA TYPE], and [DEPTH OF FIELD].`
- **Key Parameters:**
  - `[PHOTOGRAPHY STYLE]`: Cinematic editorial, vintage analog, high-fashion portrait, documentary street photography.
  - `[TONE / VIBE]`: Warm nostalgic sunset glow, moody melancholic blue, crisp high-contrast monochromatic.
  - `[CAMERA TYPE]`: 35mm Leica M6, 85mm f/1.4 portrait lens, Hasselblad medium format.
  - `[DEPTH OF FIELD]`: Shallow bokeh, tack-sharp macro, deep edge-to-edge focus.

### 6. Ultra-Realistic Headshots
- **Formula:** `Create a professional headshot of [PERSON] with [LIGHTING STYLE], [CAMERA ANGLE], and [EXPRESSION].`
- **Key Parameters:**
  - `[PERSON]`: 30-year-old tech entrepreneur, executive leader, creative art director.
  - `[LIGHTING STYLE]`: Rembrandt portrait lighting, soft ring light, golden hour side light.
  - `[CAMERA ANGLE]`: Eye-level front angle, slight three-quarter turn, tight portrait crop.
  - `[EXPRESSION]`: Confident gentle smile, poised thoughtful gaze, warm welcoming grin.

### 7. Swap Outfits or Accessories
- **Formula:** `Change the outfit of [SUBJECT] to a [CLOTHING STYLE] while maintaining realistic body proportions.`
- **Key Parameters:**
  - `[SUBJECT]`: Female model standing in studio, male subject posing outdoors.
  - `[CLOTHING STYLE]`: Tailored charcoal Italian suit, oversized streetwear hoodie, vintage silk kimono.

### 8. Maintain Character Consistency
- **Formula:** `Keep the identity of [SUBJECT] consistent across [NUMBER] images in [DIFFERENT SCENES].`
- **Key Parameters:**
  - `[SUBJECT]`: Character design profile / face reference.
  - `[NUMBER]`: 3 to 5 images.
  - `[DIFFERENT SCENES]`: Coffee shop window, rainy evening street, sunny park bench.

### 9. Enhance Details & Colors
- **Formula:** `Enhance the colors, boost vibrance, sharpen details, and balance tones of [SUBJECT] while preserving natural textures.`
- **Key Parameters:**
  - `[SUBJECT]`: Landscape panorama, product photo, architectural shot.

### 10. Combine Multiple Images
- **Formula:** `Blend [IMAGE 1] and [IMAGE 2] into a [STYLE / PURPOSE] composite with seamless lighting and shadows.`
- **Key Parameters:**
  - `[IMAGE 1]`: Foreground subject or product.
  - `[IMAGE 2]`: Environment or texture overlay.
  - `[STYLE / PURPOSE]`: Fantasy surrealism, movie poster composite, seamless commercial ad layout.

---

## Tool Execution Guide

When executing image generation or editing with `generate_image`:
1. Select the relevant Nano Banana template.
2. Replace all `[BRACKETED_VARIABLES]` with vivid, descriptive specifics.
3. Call `generate_image` with `Prompt`, `ImageName`, `AspectRatio`, and `ImagePaths` (when modifying or blending existing assets).
