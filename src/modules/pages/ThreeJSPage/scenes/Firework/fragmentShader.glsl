uniform vec3 uColor;
uniform float uProgress;

varying float vProgress;

void main() {
    // Create soft circular particle
    float dist = distance(gl_PointCoord, vec2(0.5));
    float strength = 1.0 - dist * 2.0;

    // Discard outside circle
    if (strength < 0.0) discard;

    // Fade out as progress increases
    float fadeOut = 1.0 - vProgress;
    fadeOut = pow(fadeOut, 1.5); // Smooth fade curve

    float alpha = strength * fadeOut;

    // Glow effect - brighter at center
    float glow = pow(strength, 2.0);
    vec3 finalColor = uColor * (1.0 + glow * 0.5);

    gl_FragColor = vec4(finalColor, alpha);

    #include <tonemapping_fragment>
    #include <colorspace_fragment>
}
