precision mediump float;

uniform vec3 uLightPosition;
uniform vec3 uLightColor;
uniform vec3 uAmbientColor;
uniform float uTime;

varying vec3 vNormal;
varying vec3 vPosition;

void main() {
    // Normalize the normal
    vec3 normal = normalize(vNormal);

    // Calculate light direction
    vec3 lightDir = normalize(uLightPosition - vPosition);

    // Diffuse lighting
    float diff = max(dot(normal, lightDir), 0.0);
    vec3 diffuse = diff * uLightColor;

    // Ambient lighting
    vec3 ambient = uAmbientColor;

    // Combine lighting
    vec3 finalColor = ambient + diffuse;

    gl_FragColor = vec4(finalColor, 1.0);
}
