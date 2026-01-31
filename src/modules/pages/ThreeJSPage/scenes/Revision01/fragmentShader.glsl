uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform float uFrequency;
uniform float uAmplitude;
uniform float uSpeed;

varying vec2 vUv;

void main() {
    // Colors
    vec3 black = vec3(0.0);
    vec3 white = vec3(1.0);

    // Coordinates
    vec2 uv = vUv;

    // Strength
    float dist = distance(uv, vec2(0.5)) * 2.0;
    dist += sin((uv.y + uv.x) * 10.0) * 0.1;
    dist = fract(dist * 7.0);
    float radius = 0.25;
    float strength = abs(dist - radius);
    strength = 1.0 - step(0.05, strength);

    // vec3 color = vec3(strength); // 2
    vec3 color = mix(black, white, strength);

    // Fragment
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
}
