# Firework Shader Techniques

A comprehensive guide to the GPU-based particle firework system built with Three.js shaders and React Three Fiber.

---

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Particle System Fundamentals](#particle-system-fundamentals)
3. [Vertex Shader - Physics Simulation](#vertex-shader---physics-simulation)
4. [Fragment Shader - Visual Rendering](#fragment-shader---visual-rendering)
5. [Click-to-3D Position Conversion](#click-to-3d-position-conversion)
6. [State Management for Multiple Fireworks](#state-management-for-multiple-fireworks)
7. [Post-Processing Effects](#post-processing-effects)
8. [Performance Considerations](#performance-considerations)

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        User Click Event                         │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│              Raycasting: Screen → 3D World Position             │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│           Create FireworkData (position, color, time)           │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    SingleFirework Component                      │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                   Buffer Geometry                          │  │
│  │  • positions (vec3) - all at origin                       │  │
│  │  • aDirection (vec3) - random spherical vectors           │  │
│  │  • aSpeed (float) - random speed multiplier               │  │
│  │  • aSize (float) - random size multiplier                 │  │
│  └───────────────────────────────────────────────────────────┘  │
│                              │                                   │
│                              ▼                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                    Vertex Shader (GPU)                     │  │
│  │  • Explosion physics                                       │  │
│  │  • Gravity simulation                                      │  │
│  │  • Size attenuation                                        │  │
│  └───────────────────────────────────────────────────────────┘  │
│                              │                                   │
│                              ▼                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                   Fragment Shader (GPU)                    │  │
│  │  • Circular particle shape                                 │  │
│  │  • Glow effect                                             │  │
│  │  • Fade out animation                                      │  │
│  └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                  Bloom Post-Processing Effect                    │
└─────────────────────────────────────────────────────────────────┘
```

---

## Particle System Fundamentals

### What is a GPU Particle System?

Instead of updating each particle's position on the CPU every frame (expensive), we:

1. **Pre-compute static data** (random directions, speeds, sizes)
2. **Store in GPU buffers** (BufferGeometry attributes)
3. **Animate on GPU** (vertex shader calculates positions based on time)

This allows thousands of particles at 60fps because the GPU processes them in parallel.

### Buffer Attributes

```typescript
// Each particle gets these attributes
const generateParticleData = () => {
    const positions = new Float32Array(PARTICLE_COUNT * 3); // x, y, z per particle
    const directions = new Float32Array(PARTICLE_COUNT * 3); // explosion direction
    const speeds = new Float32Array(PARTICLE_COUNT); // speed multiplier
    const sizes = new Float32Array(PARTICLE_COUNT); // size multiplier

    for (let i = 0; i < PARTICLE_COUNT; i++) {
        // All start at center
        positions[i * 3] = 0;
        positions[i * 3 + 1] = 0;
        positions[i * 3 + 2] = 0;

        // Random direction on unit sphere (uniform distribution)
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        directions[i * 3] = Math.sin(phi) * Math.cos(theta);
        directions[i * 3 + 1] = Math.sin(phi) * Math.sin(theta);
        directions[i * 3 + 2] = Math.cos(phi);

        // Randomize speed and size for natural variation
        speeds[i] = 0.5 + Math.random();
        sizes[i] = 0.5 + Math.random();
    }
    return { positions, directions, speeds, sizes };
};
```

### Uniform Sphere Distribution

The key to a realistic explosion is particles going in **uniformly random directions** on a sphere:

```javascript
const theta = Math.random() * Math.PI * 2; // Random angle around Y axis (0 to 2π)
const phi = Math.acos(2 * Math.random() - 1); // Random angle from pole (0 to π)

// Convert spherical to Cartesian coordinates
x = Math.sin(phi) * Math.cos(theta);
y = Math.sin(phi) * Math.sin(theta);
z = Math.cos(phi);
```

> **Why `acos(2 * random - 1)`?**  
> Simple `Math.random() * Math.PI` would cluster particles near the poles. Using `acos` with a uniform value in [-1, 1] ensures even distribution.

---

## Vertex Shader - Physics Simulation

The vertex shader runs **per particle, per frame** on the GPU. It calculates where each particle should be based on time.

### Full Vertex Shader

```glsl
uniform float uTime; // Time since firework started
uniform float uProgress; // Animation progress (0 to 1)
uniform float uSize; // Base particle size
uniform float uGravity; // Gravity strength

attribute vec3 aDirection; // Pre-computed explosion direction
attribute float aSpeed; // Pre-computed speed multiplier
attribute float aSize; // Pre-computed size multiplier

varying float vProgress; // Pass to fragment shader
varying float vSpeed; // Pass to fragment shader

void main() {
    float t = uProgress;

    // 1. EXPLOSION: Move particle outward from center
    vec3 explodedPosition = position + aDirection * aSpeed * t * 2.0;

    // 2. GRAVITY: Parabolic fall (physics: y = -0.5 * g * t²)
    explodedPosition.y -= uGravity * t * t * 0.5;

    // 3. DRAG: Particles slow down over time (simulates air resistance)
    float drag = 1.0 - t * 0.3;
    explodedPosition *= drag;

    // 4. TRANSFORM: Apply world/view/projection matrices
    vec4 modelPosition = modelMatrix * vec4(explodedPosition, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;

    // 5. SIZE ATTENUATION: Particles appear smaller when far from camera
    gl_PointSize = uSize * aSize * (1.0 / -viewPosition.z);

    // 6. SHRINK: Particles get smaller as they fade
    gl_PointSize *= 1.0 - t * 0.5;

    // Pass data to fragment shader
    vProgress = t;
    vSpeed = aSpeed;
}
```

### Physics Breakdown

| Effect           | Formula                            | Purpose                            |
| ---------------- | ---------------------------------- | ---------------------------------- |
| Explosion        | `position + direction * speed * t` | Particles move outward             |
| Gravity          | `y -= gravity * t²`                | Parabolic fall like real fireworks |
| Drag             | `position *= (1 - t * 0.3)`        | Particles slow down                |
| Size attenuation | `size / -viewPosition.z`           | 3D depth perception                |

---

## Fragment Shader - Visual Rendering

The fragment shader runs **per pixel of each particle** and determines its color and transparency.

### Full Fragment Shader

```glsl
uniform vec3 uColor; // Firework color
uniform float uProgress; // Animation progress

varying float vProgress; // From vertex shader
varying float vSpeed; // From vertex shader

void main() {
    // 1. CIRCULAR SHAPE: Use gl_PointCoord (0,0 to 1,1 within point sprite)
    float dist = distance(gl_PointCoord, vec2(0.5));
    float strength = 1.0 - dist * 2.0; // 1 at center, 0 at edge

    // Discard pixels outside the circle
    if (strength < 0.0) discard;

    // 2. FADE OUT: Particles become transparent over time
    float fadeOut = 1.0 - vProgress;
    fadeOut = pow(fadeOut, 1.5); // Smooth curve (slow start, fast end)

    // 3. SPEED FADE: Faster particles fade quicker (trail effect)
    float speedFade = 1.0 - vSpeed * 0.2;

    float alpha = strength * fadeOut * speedFade;

    // 4. GLOW: Brighter at center
    float glow = pow(strength, 2.0);
    vec3 finalColor = uColor * (1.0 + glow * 0.5);

    // 5. COLOR VARIATION: Slight warmth based on speed
    finalColor += vec3(0.1, 0.05, 0.0) * vSpeed;

    gl_FragColor = vec4(finalColor, alpha);

    // Three.js includes for color correction
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
```

### Key Techniques

#### gl_PointCoord

When rendering `GL_POINTS`, each point is a square. `gl_PointCoord` gives UV coordinates within that square:

```
(0,0) ─────────── (1,0)
  │                 │
  │    (0.5,0.5)    │  ← center
  │                 │
(0,1) ─────────── (1,1)
```

We use `distance(gl_PointCoord, vec2(0.5))` to make circles.

#### Soft Edges with Falloff

```glsl
float strength = 1.0 - dist * 2.0;
```

- At center (dist=0): strength = 1.0 (fully opaque)
- At edge (dist=0.5): strength = 0.0 (fully transparent)

#### Discard for Performance

```glsl
if (strength < 0.0) discard;
```

Pixels outside the circle are not rendered at all (saves GPU work and prevents square artifacts).

---

## Click-to-3D Position Conversion

Converting a 2D screen click to a 3D world position:

```typescript
const handleClick = (event) => {
    // 1. Get normalized device coordinates (-1 to 1)
    const rect = gl.domElement.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    // 2. Create ray from camera through click point
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(new THREE.Vector2(x, y), camera);

    // 3. Get point at fixed distance from camera
    const worldPos = new THREE.Vector3();
    raycaster.ray.at(5, worldPos); // 5 units from camera

    // Now worldPos is the 3D position for the firework!
};
```

### Why Raycasting?

The click is in 2D screen space, but fireworks live in 3D. Raycasting projects a line from the camera through the click point into the scene. We pick a point along that line (at distance 5) as the spawn position.

---

## State Management for Multiple Fireworks

Each firework is independent with its own lifecycle:

```typescript
interface FireworkData {
    id: number; // Unique identifier
    position: THREE.Vector3; // Spawn position
    color: THREE.Color; // Random from palette
    birthTime: number; // When it was created (R3F clock time)
}

const [fireworks, setFireworks] = useState<FireworkData[]>([]);

// Add on click
setFireworks((prev) => [...prev, newFirework]);

// Remove when complete
const handleComplete = (id) => {
    setFireworks((prev) => prev.filter((fw) => fw.id !== id));
};
```

### Time Synchronization

**Important:** The birth time must use R3F's clock, not `performance.now()`:

```typescript
// Store clock reference
const clockRef = useRef<THREE.Clock | null>(null);
useFrame((state) => {
    clockRef.current = state.clock;
});

// Use when creating firework
birthTime: clockRef.current.getElapsedTime();
```

This ensures `elapsed = clock.getElapsedTime() - birthTime` starts at 0.

---

## Post-Processing Effects

Bloom makes the fireworks glow by brightening pixels that exceed a threshold:

```tsx
import { EffectComposer, Bloom } from '@react-three/postprocessing';

<EffectComposer>
    <Bloom
        intensity={2.0} // Glow strength
        luminanceThreshold={0.1} // Brightness threshold to bloom
        luminanceSmoothing={0.8} // Smooth transition
        mipmapBlur // Higher quality blur
    />
</EffectComposer>;
```

### How Bloom Works

1. **Threshold**: Extract bright parts of the image (above luminanceThreshold)
2. **Blur**: Apply Gaussian blur to those bright parts
3. **Composite**: Add blurred glow back to original image

---

## Performance Considerations

### Why GPU Particles are Fast

| CPU Particles                         | GPU Particles                        |
| ------------------------------------- | ------------------------------------ |
| Loop through 1000 particles per frame | Process all in parallel              |
| Update positions in JavaScript        | Positions calculated in shader       |
| Upload new positions every frame      | Static buffers, only uniforms change |
| ~100-500 particles before lag         | 10,000+ particles at 60fps           |

### Optimizations Used

1. **Additive Blending**: `THREE.AdditiveBlending` - overlapping particles add brightness instead of overdrawing
2. **No Depth Write**: `depthWrite={false}` - particles don't occlude each other
3. **Transparent Sorting**: Particles render correctly regardless of order
4. **useMemo**: Particle data generated once, not every frame
5. **Auto-cleanup**: Completed fireworks are removed from state

### Memory Management

```typescript
// Remove completed fireworks to free memory
if (progress >= 1) {
    onComplete(data.id);
}
```

Each firework's buffers are garbage collected when the component unmounts.

---

## Summary

| Technique             | Purpose                         |
| --------------------- | ------------------------------- |
| GPU Particles         | Thousands of particles at 60fps |
| Buffer Geometry       | Efficient data storage on GPU   |
| Vertex Shader Physics | Explosion + gravity simulation  |
| gl_PointCoord         | Circular particle shapes        |
| Raycasting            | Screen click to 3D position     |
| React State           | Multiple concurrent fireworks   |
| Bloom Post-Processing | Glowing visual effect           |
| R3F Clock Sync        | Accurate time-based animation   |

---

## Further Reading

- [Three.js Points](https://threejs.org/docs/#api/en/objects/Points)
- [GLSL Shaders](https://thebookofshaders.com/)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- [Postprocessing Effects](https://docs.pmnd.rs/react-postprocessing)
