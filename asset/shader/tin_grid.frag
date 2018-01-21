precision mediump float;
#define PI 3.1415926535897932384626433832795

/* Texture Samples */
uniform sampler2D texture0;      // Diffuse + Mask
uniform sampler2D texture1;      // Normal
uniform sampler2D texture2;      // Edge
uniform sampler2D texture3;      // Multi
uniform sampler2D texture4;      // Special + Specular
uniform sampler2D texture5;      // Shadowmap Depth

/* General */
uniform int  frame;
varying vec3 vPos;
varying vec2 vUV;
varying vec2 wUV;
varying vec3 vNormal;
varying vec3 vLightPos;

/* Ambient Light & Shadow Settings */
const float  specularity = 0.5;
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
## IMPORT plasma

void main(void) {

  /* Shadow Map Calculations */
  float shadowValue = shadowMap();

  /* Texture Samples */
  float ff = float(frame);
  vec2  gt = vec2(ff*0.00147, .5);
  vec3  texDiffuse = texture2D(texture0, wUV.st*6.).rgb;
  vec3  texNormal  = texture2D(texture1, wUV.st*6.).rgb;
  float texMask    = texture2D(texture0, wUV.st*6.).a;
  float texSpec    = texture2D(texture4, wUV.st*6.).y;
  vec3 glow = plasma(texture2, texture3, wUV, 2.);

  /* Normal */
  vec3 normal = normalMap(texNormal);

  /* Specular */
  float specular = specularMap(texSpec, normal);

  /* Light & Shadow Values */
  vec3 aLight = mix(aShadowColor, aLightColor, shadowValue*max(0., dot(normal, -aLightDirection)));
  vec3 pLight = dynamicLight();

  /* Finalize */
  if(vUV.s >= 0.0) {
    if(texMask < 0.5) { discard; }
    gl_FragColor = vec4(texDiffuse*((aLight+pLight)+(shadowValue*specular*specularity*aLightColor)), 1.);
  }
  else {
    gl_FragColor = vec4(glow, 1.);
  }
}