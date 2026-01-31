uniform float uTime;
uniform float uProgress;
uniform float uSize;
uniform float uGravity;
uniform vec2 uResolution;

attribute float aSize;
attribute float differentMultiplier;

varying float vProgress;

void main() {
    // Explosion physics - particles move outward from center
    float progress = uProgress * differentMultiplier;
    vec3 explodedPosition = position * progress * 2.0;

    // Apply gravity (parabolic fall) - stronger effect over time
    explodedPosition.y -= uGravity * progress * 0.5;

    // Add slight trail/drag effect
    float drag = 1.0 - progress * 0.3;
    explodedPosition *= drag;

    // Standard transformation
    vec4 modelPosition = modelMatrix * vec4(explodedPosition, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;

    // Size attenuation with distance
    gl_PointSize = uSize * aSize * (1.0 / -viewPosition.z);

    // Particles shrink as they fade
    gl_PointSize *= 1.0 - progress * 0.5;
    gl_PointSize *= uResolution.y * 0.01;

    vProgress = progress;
}
