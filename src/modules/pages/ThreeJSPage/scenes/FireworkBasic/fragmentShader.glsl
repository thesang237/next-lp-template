uniform float uTime;
uniform vec3 uColor;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;
varying float vProgress;

uniform sampler2D uTexture;

float remap(float value, float originMin, float originMax, float destinationMin, float destinationMax) {
    return destinationMin + (value - originMin) * (destinationMax - destinationMin) / (originMax - originMin);
}

void main() {
    float alphaProgress = remap(vProgress, 0.9, 1.0, 1.0, 0.0);
    alphaProgress = clamp(alphaProgress, 0.0, 1.0);
    float textureAlpha = texture(uTexture, gl_PointCoord).r;

    gl_FragColor = vec4(uColor, textureAlpha * alphaProgress);

    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
