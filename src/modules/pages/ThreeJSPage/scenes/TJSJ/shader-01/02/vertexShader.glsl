precision highp float;

uniform mat4 projectionMatrix;
uniform mat4 viewMatrix;
uniform mat4 modelMatrix;

attribute vec3 position;
attribute vec2 uv;
attribute float aRandom;
varying float vRandom;
varying float vElevation;

varying vec2 vUv;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uFrequency;

void main() {
    vUv = uv;
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);
    // modelPosition.z += sin(modelPosition.y * 20.0 + uTime * 2.0) * 0.1;

    // modelPosition.z += aRandom * 0.3;
    vRandom = aRandom;

    float elevation = sin(modelPosition.x * uFrequency.x + uTime * 2.0) * 0.1;
    elevation += sin(modelPosition.y * uFrequency.y + uTime * 2.0) * 0.1;
    // modelPosition.z += elevation;

    vElevation = elevation;

    vec4 viewPosition = viewMatrix * modelPosition;
    vec4 projectedPosition = projectionMatrix * viewPosition;

    gl_Position = projectedPosition;
}
