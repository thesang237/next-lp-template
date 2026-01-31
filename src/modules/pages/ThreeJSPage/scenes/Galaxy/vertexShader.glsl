uniform float uTime;
uniform float uSize;

attribute float aScale;
attribute vec3 aRandomness;

// varying vec3 vColor;
varying float vDistanceToCenter;
varying float vAngle;
varying float vScale;

void main() {
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);

    // Rotate
    float angle = atan(modelPosition.x, modelPosition.z);
    float distanceToCenter = length(modelPosition.xz);
    float angleOffset = 1.0 * distanceToCenter * uTime * 0.1;
    angle += angleOffset;
    modelPosition.x = cos(angle) * distanceToCenter * 1.0;
    modelPosition.z = sin(angle) * distanceToCenter * 1.0;

    modelPosition.xyz += aRandomness;

    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectedPosition = projectionMatrix * viewPosition;

    gl_Position = projectedPosition;

    // Size attenuation - particles get smaller with distance
    gl_PointSize = uSize * (1.0 / -viewPosition.z) * aScale;

    vDistanceToCenter = distanceToCenter;
    vAngle = angle;
    vScale = aScale;
    // vColor = color;
}
