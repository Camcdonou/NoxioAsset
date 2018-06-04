precision mediump float;
#define PI 3.1415926535897932384626433832795

/* Texture Samples */
uniform sampler2D texture0;      // Diffuse + Specular
uniform sampler2D texture1;      // Normal
uniform sampler2D texture5;      // Shadowmap Depth Texture

/* General */
varying vec3 vPos;
varying vec3 vNormal;
varying vec3 vLightPos;
uniform vec4 color;

/* Decal */
uniform vec3 dPos;
uniform vec3 dNormal;
uniform float dSize;
uniform float dAngle;
const vec3 UP = vec3(0., 0., 1.);

/* Ambient Light & Shadow Settings */
const float  specularity = .5;
const vec3   aLightColor = vec3(0.98, 0.98, 0.98);
const vec3   aShadowColor = vec3(0.35, 0.35, 0.35);
uniform vec3 aLightDirection;

uniform vec2  cameraCenter;
uniform vec3  eyeCenter;
uniform vec3  eyeDirection;
uniform int   shadowTextureSize;

/* Dynamic Light Settings */
uniform int   pLightLength;
uniform vec3  pLightPos[64];
uniform vec3  pLightColor[64];
uniform float pLightRadius[64];

## IMPORT rotateX
## IMPORT rotateY
## IMPORT rotateZ
## IMPORT axisAngle
## IMPORT shadowMap
## IMPORT normalMap
## IMPORT specularMap
## IMPORT dynamicLight

void main(void) {

  /* Shadow Map Calculations */
  float shadowValue = shadowMap();

  /* Decal */
  vec3 rPos = dPos-vPos;
  vec3 nRot = dNormal - UP;
  rPos = rotateZ(rPos, nRot.z);
  rPos = rotateY(rPos, nRot.y);
  rPos = rotateX(rPos, nRot.x);
  rPos = rotateZ(rPos, dAngle);
  vec3 dUVW = (rPos+vec3(.5/dSize))*dSize; /* @TODO: Optimize this by moving it to vertex where possible, also clean up the dot check for transparency also! */

  /* Texture Samples */
  vec4  texDiffuse = texture2D(texture0, dUVW.st).rgba;
  vec3  texNormal  = texture2D(texture1, dUVW.st).rgb;
  float texSpec    = texture2D(texture1, dUVW.st).a;

  /* Normal */
  vec3 normal = normalMap(texNormal);

  /* Specular */
  float specular = specularMap(texSpec, normal);

  /* Light & Shadow Values */
  vec3 aLight = mix(aShadowColor, aLightColor, shadowValue*max(0., dot(normal, -aLightDirection)));
  vec3 pLight = dynamicLight();

  /* Finalize */
  if(dUVW.s > 0. && dUVW.s < 1. && dUVW.t > 0. && dUVW.t < 1. && dUVW.p > 0. && dUVW.p < 1. && dot(dNormal, vNormal) > .5) {
    gl_FragColor = vec4(texDiffuse.rgb*((aLight+pLight)+(shadowValue*specular*specularity*aLightColor)), texDiffuse.a)*color;
  }
  else { discard; }
}