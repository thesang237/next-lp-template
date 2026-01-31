# Flow Shader Breakdown

A visual guide to understanding the plasma-like shader effect.

---

## 1. Coordinate Normalization

```glsl
vec2 p = (gl_FragCoord.xy * 2.0 - uResolution) / uResolution.y / uScale;
```

```mermaid
graph LR
    A["Screen pixels<br/>(0 to 1920)"] --> B["Center at origin<br/>(-960 to 960)"]
    B --> C["Normalize by height<br/>(-1.0 to 1.0)"]
    C --> D["Scale zoom<br/>(-3.3 to 3.3)"]
```

| Step      | Formula              | Result              |
| --------- | -------------------- | ------------------- |
| Raw       | `gl_FragCoord.xy`    | Bottom-left = (0,0) |
| Center    | `* 2.0 - resolution` | Center = (0,0)      |
| Normalize | `/ resolution.y`     | Aspect-correct      |
| Scale     | `/ 0.3`              | Zoom out            |

---

## 2. The Double Loop Structure

```
┌─────────────────────────────────────────────────────┐
│  OUTER LOOP (i = 0 to 10)                           │
│  └─ Controls color layers & pattern complexity     │
│                                                     │
│    ┌─────────────────────────────────────────────┐  │
│    │  INNER LOOP (f = 1 to 9)                    │  │
│    │  └─ Accumulates sine wave distortions       │  │
│    │     v += sin(v.yx * f + i + time) / f       │  │
│    └─────────────────────────────────────────────┘  │
│                                                     │
│    Color accumulation after inner loop:             │
│    o += rainbow_color / length(v)                   │
└─────────────────────────────────────────────────────┘
```

---

## 3. The Distortion Engine

```glsl
v += sin(v.yx * f + i + time) / f;
```

### Key Techniques:

| Technique       | Code     | Visual Effect                 |
| --------------- | -------- | ----------------------------- |
| **Swizzle**     | `v.yx`   | Swaps x↔y, creates swirling   |
| **Frequency**   | `* f`    | Higher f = finer detail       |
| **Phase shift** | `+ i`    | Each layer offset differently |
| **Animation**   | `+ time` | Continuous flow motion        |
| **Damping**     | `/ f`    | High frequencies are subtle   |

### Frequency Layers Visualization:

```
f=1: ░░░▓▓▓▓▓░░░░░▓▓▓▓▓░░░  (large waves)
f=2: ░▓▓░░▓▓░░▓▓░░▓▓░░▓▓░  (medium)
f=3: ░▓░▓░▓░▓░▓░▓░▓░▓░▓░▓  (fine detail)
     ─────────────────────
SUM: ░▒▓█▓▒░▒▓██▓▒░▒▓█▓▒░  (complex pattern)
```

---

## 4. Rainbow Color Generation

```glsl
(cos(i + vec4(0.0, 1.0, 2.0, 3.0)) + 1.0) / 6.0
```

Each outer loop iteration `i` produces a different color:

```
i=0:  cos(0,1,2,3) → R:1.0  G:0.54 B:-0.4 A:-1.0
i=1:  cos(1,2,3,4) → R:0.54 G:-0.4 B:-1.0 A:-0.7
i=2:  cos(2,3,4,5) → R:-0.4 B:-1.0 B:-0.7 A:0.28
...cycles through spectrum...
```

```mermaid
pie title Color Phase Offsets
    "Red (0)" : 1
    "Green (+1)" : 1
    "Blue (+2)" : 1
    "Alpha (+3)" : 1
```

---

## 5. Intensity from Distance

```glsl
o += color / length(v);
```

- `length(v)` = distance from distorted origin
- **Small distance** → **Bright** (divide by small number)
- **Large distance** → **Dim** (divide by large number)

```
        BRIGHT
           │
     ██████████
    ████████████
   ██████░░██████     ← gradient falloff
    ████████████
     ██████████
           │
          DIM
```

---

## 6. Tone Mapping

```glsl
o = tanh(o * o);
```

| Input | After `o*o` | After `tanh()` |
| ----- | ----------- | -------------- |
| 0.5   | 0.25        | 0.24           |
| 1.0   | 1.0         | 0.76           |
| 2.0   | 4.0         | 0.99           |
| 10.0  | 100.0       | 1.0            |

```
INPUT:   ░░▒▒▓▓██████████████████████  (can exceed 1.0)
                        ↓
OUTPUT:  ░░▒▒▓▓████████████████████▓▓  (clamped smoothly)
```

**Why `tanh(o*o)`?**

- `o*o` boosts contrast (squares enhance differences)
- `tanh()` smoothly compresses to [0,1] range
- Prevents harsh clipping, creates smooth glow

---

## Parameters Cheat Sheet

| Uniform               | Low Value                 | High Value                 |
| --------------------- | ------------------------- | -------------------------- |
| `uScale`              | Zoomed in, large patterns | Zoomed out, dense patterns |
| `uOuterIterations`    | Simple, few colors        | Complex, rainbow layers    |
| `uInnerIterations`    | Smooth, blob-like         | Detailed, intricate swirls |
| `uColorIntensity`     | Dim, subtle               | Bright, saturated          |
| `uDistortionStrength` | Stable, geometric         | Wild, chaotic flow         |
