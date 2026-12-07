# Adding a personalised 3D model of you

The site is ready for a real 3D model. Right now the hero shows your **actual photograph mounted on a
3D slab** (real lighting, cursor tilt, in-frame parallax, entrance animation). That is honest, but it is a
photo in a 3D scene, not a 3D model of your head.

A faithful 3D likeness cannot be generated reliably from one casual selfie inside this codebase. You need
an external tool (or a 3D artist). Once you have a `.glb` file, the site picks it up automatically.

## 1. Get the reference photos right
One selfie gives a weak result. For a likeness that actually looks like you:
- 3–5 photos: straight on, 45° left, 45° right, and a profile if the tool accepts it.
- Even, soft light (near a window, no harsh overhead light), neutral expression, hair as you normally wear it.
- Plain background, camera at eye level, no glasses glare.

## 2. Generate the model (pick one route)
Tools change quickly, so check which ones are currently available and what their licence allows.

| Route | What you get | Notes |
|---|---|---|
| **Photo-to-avatar services** (e.g. Avaturn) | Full-body, already rigged avatar from selfies, GLB export | Fastest. Likeness is "stylised realistic". Pick smart-casual clothing (e.g. a dark overshirt or blazer). |
| **Image-to-3D generators** (e.g. Meshy, Tripo, Hunyuan3D) | Textured mesh from a photo | Usually **not rigged** — run it through Mixamo (below) or use it as a static bust. |
| **3D artist / Blender** | Best likeness and control | Ask for: GLB, < 8 MB, < 50k triangles, 2K textures, Mixamo-compatible skeleton, an `idle` animation. |

**Rigging & idle animation (if the model has none):** upload the model to Adobe Mixamo, auto-rig it,
choose a subtle idle animation ("Breathing Idle" / "Happy Idle"), download as FBX, then convert to GLB
in Blender (*File → Import FBX → Export glTF 2.0 (.glb)*).

## 3. Optimise
```powershell
npx @gltf-transform/cli optimize sachin-raw.glb sachin.glb --texture-compress webp --texture-size 2048
```
Aim for **under ~8 MB**. Draco-compressed files work too (the decoder is fetched automatically).

## 4. Drop it in
Save the file as:

```
public/models/sachin.glb
```

Reload the site. The hero will:
- load the GLB instead of the photo slab,
- play an animation clip whose name contains `idle` (or the first clip),
- turn the head/neck bones toward the cursor (bones whose names contain `Head` / `Neck`),
- add gentle breathing if the file has no animation,
- auto-scale and frame the model as a head-and-shoulders bust.

Framing tweaks live in `src/components/three/Avatar.tsx` (the `4.4` height and `1.55` head line).

## Loading, errors and fallbacks
| Situation | What visitors see |
|---|---|
| No file at `public/models/sachin.glb` | The photo panel (current behaviour) |
| File is downloading | The photo panel, swapped for the model once it has loaded |
| File isn't a valid GLB/glTF, or fails to load or parse | The photo panel; a `[portfolio]` warning in the browser console explains why |
| No WebGL, or *reduced motion* turned on | A static portrait image |

The hero container carries `data-avatar="checking | absent | loading | ready | error | static"`. Inspect it to see
which path ran.

**What was tested (December 2026):** a generated test GLB (simple rigged figure with `Hips/Spine/Neck/Head`
bones and an `Idle` clip) loaded, was framed as a bust and replaced the photo, and its head followed the
cursor. A deliberately corrupt file fell back to the photo with a console warning.

A real Avaturn-generated full-body model (photo-to-avatar, rigged, exported "with animation") was tested
next and surfaced a real bug: its idle clip doesn't keyframe the head/neck bones, so the old code — which
only reset those bones to their rest pose when the file had *no* animation — left the cursor-follow offset
accumulating once per frame with nothing to reset it, and the head span to an absurd angle within a couple
of seconds. Fixed by always resetting head/neck to their captured rest pose before applying the look offset,
regardless of whether the file is animated. With that fix the Avaturn model framed and tracked correctly.

To check your model before publishing: run `npm run dev`, open the site, and confirm `data-avatar="ready"`
on the hero. Move the cursor around and watch the head follow.
