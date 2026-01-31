attribute float aTimeMultiplier;

uniform float uTime;
uniform float uSize;
uniform vec2 uResolution;
uniform float uProgress;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;
varying float vProgress;

float remap(float value, float originMin, float originMax, float destinationMin, float destinationMax) {
    return destinationMin + (value - originMin) * (destinationMax - destinationMin) / (originMax - originMin);
}

void main() {
    vec3 newPosition = position;
    float progress = uProgress * aTimeMultiplier;

    // Exploding animation
    float explodingProgress = remap(progress, 0.0, 0.15, 0.0, 1.0);
    explodingProgress = clamp(explodingProgress, 0.0, 1.0);
    explodingProgress = 1.0 - pow(1.0 - explodingProgress, 2.0);
    newPosition *= explodingProgress;

    // Falling animation
    float fallingProgress = remap(progress, 0.1, 1.0, 0.0, 1.0);
    fallingProgress = clamp(fallingProgress, 0.0, 1.0);
    fallingProgress = pow(fallingProgress, 2.0);
    newPosition.y -= fallingProgress;

    // Scaling animation
    float sizeOpeningProgress = remap(progress, 0.0, 0.15, 0.0, 1.0);
    float sizeClosingProgress = remap(progress, 0.15, 1.0, 1.0, 0.0);
    float sizeProgress = min(sizeOpeningProgress, sizeClosingProgress);
    sizeProgress = clamp(sizeProgress, 0.0, 1.0);

    // Twinkling animation
    float twinklingProgress = remap(progress, 0.1, 1.0, 0.0, 1.0);
    twinklingProgress = clamp(twinklingProgress, 0.0, 1.0);
    float sizeTwinkling = sin(progress * 30.0) * 0.5 + 0.5;
    sizeTwinkling = 1.0 - sizeTwinkling * twinklingProgress;

    // Position
    vec4 modelPosition = modelMatrix * vec4(newPosition, 1.0);
    vec4 viewPosition = viewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;

    // Final Point Size
    gl_PointSize = uSize * uResolution.y * sizeProgress * sizeTwinkling;
    gl_PointSize /= -viewPosition.z;

    // Varyings
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vPosition = newPosition;
    vProgress = progress;
}
