uniform float uTime;
uniform vec2 uResolution;
uniform float uScale;
uniform float uOuterIterations;
uniform float uInnerIterations;
uniform float uColorIntensity;
uniform float uDistortionStrength;

void main() {
    vec4 o = vec4(0.0);

    // Normalized coordinates: (FC.xy*2.-r)/r.y/.3
    // FC = gl_FragCoord, r = uResolution
    vec2 p = (gl_FragCoord.xy * 2.0 - uResolution) / uResolution.y / uScale;
    vec2 v;

    // Outer loop - controls main pattern iterations
    for (float i = 0.0; i < uOuterIterations; i++) {
        // Inner loop - accumulates sine distortions
        v = p;
        for (float f = 1.0; f <= uInnerIterations; f++) {
            // v += sin(v.yx * f + i + t) / f
            v += sin(v.yx * f + i + uTime) / f * uDistortionStrength;
        }

        // Color accumulation: (cos(i + vec4(0,1,2,3)) + 1) / 6 / length(v)
        // Creates rainbow-like color cycling
        o += (cos(i + vec4(0.0, 1.0, 2.0, 3.0)) + 1.0) / 6.0 / length(v) * uColorIntensity;
    }

    // Tone mapping with tanh(o*o) for smooth saturation
    o = tanh(o * o);
    o.a = 1.0;

    gl_FragColor = o;
    #include <colorspace_fragment>
}
