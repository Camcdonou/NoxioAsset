precision mediump float;
#define PI 3.1415926535897932384626433832795

/* Texture Samples */
uniform sampler2D texture0;      // Diffuse + Specular
uniform sampler2D texture5;      // Shadowmap Depth
const float TEXEL_SIZE = 16.;
const float TEXEL_OFFSET = (1./TEXEL_SIZE)*.5;

/* General */
varying vec3 vPos;
varying vec2 vUV;
varying vec3 vNormal;
varying vec3 vLightPos;

/* Ambient Light & Shadow Settings */
const float  specularity = 0.1;
const vec3   aLightColor = vec3(0.93, 0.93, 0.89);
const vec3   aShadowColor = vec3(0.68, 0.69, 0.77);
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
## IMPORT specularMap
## IMPORT dynamicLight
## IMPORT trunc

void main(void) {

  /* Shadow Map Calculations */
  float shadowValue = shadowMap();

  /* Texture Samples */
  vec2  coordTexel = vec2((trunc(vUV.x*TEXEL_SIZE)/TEXEL_SIZE)+TEXEL_OFFSET, -((trunc(vUV.y*TEXEL_SIZE)/TEXEL_SIZE)+TEXEL_OFFSET));
  vec3  texDiffuse = texture2D(texture0, coordTexel).rgb;
  float texMask    = texture2D(texture0, coordTexel).a;

  /* Normal */
  vec3 normal = vNormal;

  /* Specular */
  /*float specular = specularMap(texSpec, normal);*/
  float specular = .25;

  /* Light & Shadow Values */
  vec3 aLight = mix(aShadowColor, aLightColor, shadowValue*max(0., dot(normal, -aLightDirection)));
  vec3 pLight = dynamicLight();

  /* Finalize */
  if(texMask < 0.5) { discard; }
  gl_FragColor = vec4(texDiffuse*((aLight+pLight)+(shadowValue*specular*specularity*aLightColor)), 1.);
}