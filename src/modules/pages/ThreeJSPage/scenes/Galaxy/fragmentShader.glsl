uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;

// varying vec3 vColor;
varying float vDistanceToCenter;
varying float vAngle;
varying float vScale;

vec3 hsv2rgb(vec3 c) {
    vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
    vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
    return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}

void main() {
    // Create circular particles using gl_PointCoord
    float distanceToCenter = distance(gl_PointCoord, vec2(0.5));

    // Soft circular shape with glow
    float strength = 1.0 - distanceToCenter * 3.0;
    // strength = pow(strength, 2.0);

    // Discard pixels outside the circle
    if (strength < 0.0) discard;

    // Mix colors
    // vec3 color = mix(uColor1, uColor2, vDistanceToCenter);

    float hue = vAngle / (2.0 * 3.14159) + uTime * 0.1;
    vec3 color = hsv2rgb(vec3(hue, 0.8, 1.0));

    float twinkle = sin(uTime * 5.0 + vScale * 100.0) * 0.5 + 0.5;
    gl_FragColor = vec4(color, strength * twinkle);
    // gl_FragColor = vec4(vec3(strength), 1.0);

    #include <colorspace_fragment>
}
