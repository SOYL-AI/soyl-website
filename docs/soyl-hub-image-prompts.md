# SOYL Hub — Image-Generation Prompt Sheet

Prompts for producing **product photography**, not "AI art". Feed these to a high-fidelity
image model (Midjourney, Firefly, or a product-render pipeline). Keep a consistent device
identity across all shots: a soft-white ceramic **tapered cylinder — flat top and bottom,
gently narrowing toward the top**, a single recessed **mint (#AFD0CC) light ring** near the
top, a fine seam line near the base, no visible buttons.

**Global style tokens (append to every prompt):**
> studio product photography, 85mm lens, shallow depth of field, soft diffused key light with
> gentle rim light, seamless background, true-to-life materials, color-accurate, high detail,
> no text, no logos, no people unless specified, photoreal, 8k, --ar as noted

---

## 1. Hero render
> A premium in-room AI device: a soft matte-white ceramic tapered cylinder, ~18cm tall, with a
> flat top and flat bottom that gently narrows toward the top, a single glowing mint (#AFD0CC)
> light ring recessed near the top, and one fine horizontal seam near the base.
> Three-quarter front view, floating slightly above a pale pearl-grey surface with a soft
> contact shadow. Calm, minimal, Apple-grade industrial design. Light pearl background. --ar 4:5

## 2. Exploded render
> The same soft-white ceramic device shown as a clean exploded view, components separated
> vertically along its central axis: outer ceramic shell, mint light-ring assembly, speaker
> driver, sensor array board, and base. Floating with even spacing, subtle drop shadows, thin
> mint accent lines connecting parts. Technical yet beautiful, light studio background. --ar 1:1

## 3. Hospitality room scene
> The device resting on a warm wooden nightstand in an elegant boutique hotel suite at dusk.
> Soft bedside lamp glow, a neatly made bed out of focus behind it, the device's mint ring
> gently illuminated. Warm, inviting, editorial hospitality photography. Shallow depth of
> field. --ar 16:9

## 4. Device closeups
> Macro detail of the device's upper third: the recessed mint (#AFD0CC) light ring catching
> light, the fine seam line, the smooth matte-ceramic micro-texture. Extreme detail, soft
> gradient falloff, light background. --ar 4:5

## 5. Sensor visualization
> The device on a pale surface with elegant, minimal concentric ripple rings emanating outward
> across the surface in mint (#AFD0CC), suggesting ambient sensing and voice — restrained,
> tasteful, not sci-fi. Top-down three-quarter angle, light background, soft shadows. --ar 16:9

## 6. Guest interaction scene
> A guest's hand reaching toward / speaking near the device on a hotel desk, the mint ring lit
> to show it is listening. Warm natural window light, focus on the device, the person softly
> out of focus. Authentic, premium, candid hospitality moment. --ar 3:2

---

### Where these drop in
Replace the four labeled placeholder tiles in `SoylHubFlagship.tsx` (`RENDER_SLOTS`) and the
3D hero (`SoylHubDevice.tsx`) can stay as the live interactive piece or be swapped for the
hero render. The layout is modular — no redesign needed when real renders arrive.
