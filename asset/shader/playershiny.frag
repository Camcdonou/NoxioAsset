precision mediump float;
#define PI 3.1415926535897932384626433832795

/* Texture Samples */
uniform sampler2D texture0;      // Diffuse + Specular
uniform sampler2D texture1;      // Normal
uniform sampler2D texture2;      // Shiny Color
uniform sampler2D texture5;      // Shadowmap Depth
uniform samplerCube cube;

/* General */
uniform vec3 color;
varying vec3 vPos;
varying vec2 vUV;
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

void main(void) {

  /* Shadow Map Calculations */
  float shadowValue = shadowMap();

  /* Texture Samples */
  vec3  texDiffuse = texture2D(texture0, vUV.st).rgb;
  vec3  texNormal  = texture2D(texture1, vUV.st).rgb;
  vec3  texShine  = texture2D(texture2, vUV.st).rgb;
  float texSpec    = texture2D(texture0, vUV.st).a;

  float broit = (texDiffuse.r+texDiffuse.g+texDiffuse.b)/3.;
  vec3 colorize = broit > .5              ?
  (mix(color, vec3(1.), (broit-.5)*2.)) :
  (mix(vec3(0.), color, (broit)*2.))     ;
  vec3 texColor=colorize;

  /* Normal */
  vec3 normal = normalMap(texNormal);

  /* Specular */
  float specular = specularMap(texSpec, normal);

  /* Cubemap */
  vec3 cRef  = reflect(normalize(vPos-(-eyeCenter)), normal);
  vec3 texCube = textureCube(cube, cRef).rgb;
  
  /* Mix Color */
  vec3 qBroit = vec3((texCube.r + texCube.g + texCube.b)/3.);
  vec3 recolor = broit > 0.725 ? mix(texShine*qBroit, vec3(1.), 0.15) : texColor;

  /* Light & Shadow Values */
  vec3 aLight = mix(aShadowColor, aLightColor, shadowValue*max(0., dot(normal, -aLightDirection)));
  vec3 pLight = dynamicLight();


  /* Finalize */
  gl_FragColor = vec4(recolor*((aLight+pLight)+(shadowValue*specular*specularity*aLightColor)), 1.);
}