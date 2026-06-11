# AI Desk — Image-Generation Prompt Sheet

Goal: **believable near-future product photography**, not sci-fi concept art. AI Desk is a
calm personal-AI appliance you own — restrained industrial design, warm and human, never a
glowing movie prop. Consistent identity: a small matte object (think a refined book-sized
slab or a soft monolith) in warm graphite/aluminium with one subtle mint (#AFD0CC) status line.

**Global style tokens (append to every prompt):**
> editorial product photography, 50mm lens, natural soft light, warm neutral palette, true
> materials, color-accurate, high detail, no text, no logos, photoreal, 8k, --ar as noted

---

## 1. The appliance (hero)
> A small, calm personal-AI appliance: a refined matte-graphite slab about the size of a
> hardcover book, softened edges, a single thin mint (#AFD0CC) status light along one edge.
> Sitting on a warm oak desk, three-quarter view, soft window light, shallow depth of field.
> Quiet, premium, owned-not-rented feeling. --ar 4:3

## 2. On your desk (lifestyle)
> The appliance on a warm, lived-in home-office desk beside a laptop, a notebook, and a cup of
> coffee, soft morning light through a window. The device blends in — calm, unobtrusive,
> belonging. Candid, editorial, human. --ar 16:9

## 3. Private by design
> A close, moody still life of the appliance, closed and dark, with the thin mint status line
> the only light — communicating privacy, ownership, and local intelligence. Deep shadows,
> minimal, confident. Dark warm background. --ar 4:3

## 4. The knowledge graph (abstract, optional)
> An elegant abstract visualization of a personal knowledge graph: soft points of light in
> mint (#AFD0CC) connected by fine lines, growing denser toward a brighter centre, on a near-
> black background. Calm, premium, scientific — not neon, not sci-fi. --ar 16:9

## 5. Macro detail
> Macro of the appliance's edge: the fine mint status line, the soft-touch matte texture, the
> precise seam. Extreme detail, soft gradient light, warm neutral background. --ar 4:5

---

### Where these drop in
Replace the three labeled placeholder tiles in `AiDeskFlagship.tsx` (`RENDER_SLOTS`). The live
knowledge-graph scroll scene (`AiDeskGraph.tsx`) stays as the interactive centerpiece. Layout
is modular — no redesign needed when renders arrive.
