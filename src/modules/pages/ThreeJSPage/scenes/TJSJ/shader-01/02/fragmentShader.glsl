#define PI 3.1415926535897932384626433832795

precision highp float;

varying vec2 vUv;
varying float vRandom;
varying float vElevation;

uniform sampler2D uTexture;
uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uColor;

float random(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

vec2 rotate(vec2 uv, float rotation, vec2 mid) {
    return vec2(cos(rotation) * (uv.x - mid.x) + sin(rotation) * (uv.y - mid.y) + mid.x, cos(rotation) * (uv.y - mid.y) - sin(rotation) * (uv.x - mid.x) + mid.y);
}

vec4 permute(vec4 x) {
    return mod((x * 34.0 + 1.0) * x, 289.0);
}
//	Classic Perlin 2D Noise
//	by Stefan Gustavson
//
vec2 fade(vec2 t) {
    return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

float cnoise(vec2 P) {
    vec4 Pi = floor(P.xyxy) + vec4(0.0, 0.0, 1.0, 1.0);
    vec4 Pf = fract(P.xyxy) - vec4(0.0, 0.0, 1.0, 1.0);
    Pi = mod(Pi, 289.0); // To avoid truncation effects in permutation
    vec4 ix = Pi.xzxz;
    vec4 iy = Pi.yyww;
    vec4 fx = Pf.xzxz;
    vec4 fy = Pf.yyww;
    vec4 i = permute(permute(ix) + iy);
    vec4 gx = 2.0 * fract(i * 0.0243902439) - 1.0; // 1/41 = 0.024...
    vec4 gy = abs(gx) - 0.5;
    vec4 tx = floor(gx + 0.5);
    gx = gx - tx;
    vec2 g00 = vec2(gx.x, gy.x);
    vec2 g10 = vec2(gx.y, gy.y);
    vec2 g01 = vec2(gx.z, gy.z);
    vec2 g11 = vec2(gx.w, gy.w);
    vec4 norm = 1.79284291400159 - 0.85373472095314 * vec4(dot(g00, g00), dot(g01, g01), dot(g10, g10), dot(g11, g11));
    g00 *= norm.x;
    g01 *= norm.y;
    g10 *= norm.z;
    g11 *= norm.w;
    float n00 = dot(g00, vec2(fx.x, fy.x));
    float n10 = dot(g10, vec2(fx.y, fy.y));
    float n01 = dot(g01, vec2(fx.z, fy.z));
    float n11 = dot(g11, vec2(fx.w, fy.w));
    vec2 fade_xy = fade(Pf.xy);
    vec2 n_x = mix(vec2(n00, n01), vec2(n10, n11), fade_xy.x);
    float n_xy = mix(n_x.x, n_x.y, fade_xy.y);
    return 2.3 * n_xy;
}

void main() {
    // vec2 uv = (vUv - 0.5) * 2.0; // 1
    vec2 uv = vUv; // 2
    // vec2 uv = floor(vUv * 50.0) / 50.0; // 3 pixelate
    // vec2 uv = fract(vUv * 1.0); // 4 grid + rotate each cell
    // uv = rotate(uv, -uTime * 0.0 - PI / 4.0, vec2(0.5)); // rotate the whole canvas
    // uv = floor(uv * 100.0) / 100.0;
    // vec2 uv = rotate(vUv, PI * 0.25, vec2(0.5)); // 5 rotate the whole grid
    // uv = fract(uv * 5.0);

    // uv.x *= uResolution.x / uResolution.y;

    // float barX = step(0.4, mod(uv.x * 10.0 - 0.2, 1.0)) * step(0.8, mod(uv.y * 10.0, 1.0));
    // float barY = step(0.4, mod(uv.y * 10.0 - 0.2, 1.0)) * step(0.8, mod(uv.x * 10.0, 1.0));
    // float strength = barX + barY;

    // float strength = pow(max(abs(mod(uv.x * 10.0, 1.0) - 0.5) * 2.0, abs(mod(uv.y * 10.0, 1.0) - 0.5) * 2.0), 2.0);

    // float strength = step(0.2, max(abs(uv.x - 0.5), abs(uv.y - 0.5)));
    // strength *= 1.0 - step(0.25, max(abs(uv.x - 0.5), abs(uv.y - 0.5)));

    // float strength = floor(uv.x * 10.0) / 10.0 * floor(uv.y * 10.0) / 10.0; // xy grid

    // vec2 gridUv = vec2(floor(uv.x * 10.0) / 10.0 * floor((uv.y + uv.x * 0.5) * 10.0) / 10.0); // skewed xy grid
    // float strength = random(gridUv);
    // float strength = floor((uv.y + uv.x * 0.5) * 10.0) / 10.0; // skewed y grid

    // float strength = length(uv);

    // float strength = distance(uv, vec2(0.5));
    // float strength = distance(vec2(uv.x, 0.5 + (uv.y - 0.5) * 10.0), vec2(0.5));
    // strength = 0.15 / strength;

    // strength = pow((1.0 - strength), 10.0);

    // float strength = 0.15 / distance(vec2(uv.x, 0.5 + (uv.y - 0.5) * 10.0), vec2(0.5)); // star glare
    // strength *= 0.15 / distance(vec2(0.5 + (uv.x - 0.5) * 10.0, uv.y), vec2(0.5));

    // float strength = step(0.015, abs(distance(uv, vec2(0.5)) - 0.25)); // black stroke circle

    // float strength = 1.0 - step(0.015, abs(distance(uv, vec2(0.5)) - 0.25)); // white stroke circle

    // uv = vec2(uv.x + sin(uv.y * 20.0 + uTime * 5.0) * 0.125, uv.y + sin(uv.x * 20.0 + uTime * 5.0) * 0.125);
    // float strength = 1.0 - step(0.01, abs(distance(uv, vec2(0.5)) - 0.3)); // white stroke circle with distortion

    // float angle = atan(uv.x - 0.5, uv.y - 0.5) / (PI * 2.0) + 0.5; // core angle
    float angle = atan(uv.y - 0.5, uv.x - 0.3) / (PI * 2.0) + 0.5; // 1 first gradient
    angle += atan(-uv.y + 0.5, -uv.x + 0.7) / (PI * 2.0) + 0.5; // 1 second gradient
    // float strength = angle; // 2
    // float strength = mod(angle * 10.0, 1.0); //3
    float strength = sin(angle * PI * 12.0 + uTime * 2.0); // 1 map angle to sin

    float dist = distance(uv, vec2(0.5));
    // float angle = atan(uv.x - 0.5, uv.y - 0.5) / (PI * 2.0) + 0.5;
    // float radius = 0.25 + 1.0 * sin(angle * 100.0 + uTime * 1.0) * 0.01;
    // float strength = 1.0 - step(0.02, abs(dist - radius));

    float angle2 = atan(uv.x - 0.5, uv.y - 0.5) / (PI * 2.0) + 0.5;
    float radius = 0.35 + 1.0 * sin(angle2 * 100.0 + uTime * 2.0) * 0.0;
    strength = min(1.0 - step(0.01, dist - radius), strength);

    strength *= rotate(vec2(strength, strength), PI * 0.5, vec2(0.5)).x;
    strength = smoothstep(0.5, 0.45, strength);

    // float strength = cnoise(uv * 20.0 + uTime * 1.0);
    // strength = 1.0 - abs(strength);

    // float strength = step(0.75, sin(cnoise(uv * 5.0) * 20.0));

    // vec3 black = vec3(0.0, 0.0, 0.35);
    vec3 color01 = vec3(0.0, 0.0, 0.0);
    // vec3 color02 = vec3(uv, sin(uTime * 1.0) * 0.5 + 0.98);
    vec3 color02 = vec3(1.0, 0.75, 0.0);
    vec3 finalColor = mix(color01, color02, strength);

    gl_FragColor = vec4(finalColor, 1.0);
    // gl_FragColor = vec4(0.15, strength, 0.3, 1.0); // purrple
    // gl_FragColor = vec4(0.2, 0.3, 0.7, strength);
}
