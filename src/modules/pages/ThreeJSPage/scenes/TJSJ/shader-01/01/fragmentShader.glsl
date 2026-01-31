precision mediump float;

varying vec2 vUv;
varying float vRandom;
varying float vElevation;

uniform sampler2D uTexture;
uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uColor;

void main() {
    vec2 uv = (vUv - 0.5) * 2.0;
    uv.x *= uResolution.x / uResolution.y;

    // gl_FragColor = vec4(0.5, vRandom, 1.0, 1.0);
    vec4 textureColor = texture2D(uTexture, vUv);
    textureColor.rgb *= vElevation * 2.0 + 0.75;

    // gl_FragColor = vec4(uColor, 1.0);
    gl_FragColor = textureColor;
}
