# Hero background video

`HeroSection.tsx` looks for **`silk-loop.mp4`** in this folder.

It is intentionally missing from the repo. Until you add it, the hero falls back to
the poster image and still renders correctly — the `<video>` element removes itself
on error rather than showing a black box.

## Spec

| Property | Target |
|---|---|
| Filename | `silk-loop.mp4` |
| Codec | H.264 (baseline/main) for broad support |
| Length | 6–10s, seamless loop |
| Resolution | 1920×1080 max — it sits behind a 70–90% opacity mask, so detail is wasted |
| Size | **Under ~2 MB.** It is decorative and autoplays; a heavy file directly damages LCP |
| Audio | None. Strip the track entirely — it is `muted`, so audio is pure payload |

## Content direction

Slow silk or velvet movement in deep cherry (`#4A0E17`) and champagne (`#C5A059`)
tones. It must read as texture, not as a subject — anything with a focal point will
fight the headline sitting on top of it.

Also add a matching `poster` still and swap `BACKGROUND_POSTER` in `HeroSection.tsx`
away from the Unsplash placeholder at the same time.
