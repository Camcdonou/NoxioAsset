precision mediump float;

uniform sampler2D texture0;
uniform sampler2D texture5;

varying vec3 vPos;
varying vec3 vUV;
varying vec3 vNormal;
varying vec3 vLightPos;

uniform vec3 dPos;
uniform vec3 dNormal;
uniform float dSize;
uniform float dAngle;

uniform vec2 cameraCenter;

const   vec3 sourceAmbientColor=vec3(0.8, 0.8, 0.8);
const   vec3 sourceDiffuseColor=vec3(1.0, 1.0, 1.0); /* Rename all this crap? @FIXME */
uniform vec3 sourceDirection;

const   vec3 matAmbientColor=vec3(0.3, 0.3, 0.3);
const   vec3 matDiffuseColor=vec3(1.0, 1.0, 1.0);
const   float matShininess=10.0;

uniform int pLightLength;
uniform vec3 pLightPos[64];
uniform vec3 pLightColor[64];
uniform float pLightRadius[64];

uniform float shadowMaxRadius; /* make const @FIXME */
const   float shadowMaxRadiusBlend = 2.0;

const float DEG_TO_RAD = 3.141592653589793 / 180.0;

mat3 rotateX(float rad) {
    float c = cos(rad);
    float s = sin(rad);
    return mat3(
        1.0, 0.0, 0.0,
        0.0, c, s,
        0.0, -s, c
    );
}
mat3 rotateY(float rad) {
    float c = cos(rad);
    float s = sin(rad);
    return mat3(
        c, 0.0, -s,
        0.0, 1.0, 0.0,
        s, 0.0, c
    );
}
mat3 rotateZ(float rad) {
    float c = cos(rad);
    float s = sin(rad);
    return mat3(
        c, s, 0.0,
        -s, c, 0.0,
        0.0, 0.0, 1.0
    );
}


void main(void) {
  vec3 rPos = dPos-vPos;
  rPos = rotateZ(dAngle) * rPos;
  vec3 dUVW = (rPos+vec3(0.5/dSize))*dSize;

  vec4 color=vec4(texture2D(texture0, dUVW.st));

  if(dUVW.s > 0.0 && dUVW.s < 1.0 && dUVW.t > 0.0 && dUVW.t < 1.0 && dUVW.p > 0.0 && dUVW.p < 1.0) { gl_FragColor = color; }
  else { discard; }
}