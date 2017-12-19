precision mediump float;
#define PI 3.1415926535897932384626433832795
#define qPI 3.1415926535897932384626433832795*.25

/* Texture Samples */
uniform sampler2D texture0;      // Diffuse + Specular
uniform sampler2D texture1;      // Normal
uniform sampler2D texture5;      // Shadowmap Depth Texture

/* General */
varying vec3 vPos;
varying vec3 vUV;
varying vec3 vNormal;
varying vec3 vLightPos;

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
const   float shadowMaxRadius = 12.;
const   float shadowMaxRadiusBlend = 2.;

/* Dynamic Light Settings */
const   int   pMaxLights = 32;    // Stop drawing lights after this #
uniform int   pLightLength;
uniform vec3  pLightPos[64];
uniform vec3  pLightColor[64];
uniform float pLightRadius[64];

vec3 rotateX(vec3 a, float r) {
    float cosDegrees = cos(r);
    float sinDegrees = sin(r);

    float y = (a.y * cosDegrees) + (a.z * sinDegrees);
    float z = (a.y * -sinDegrees) + (a.z * cosDegrees);

    return vec3(a.x, y, z);
}

vec3 rotateY(vec3 a, float r) {
    float cosDegrees = cos(r);
    float sinDegrees = sin(r);

    float x = (a.x * cosDegrees) + (a.z * sinDegrees);
    float z = (a.x * -sinDegrees) + (a.z * cosDegrees);

    return vec3(x, a.y, z);
}

vec3 rotateZ(vec3 a, float r) {
    float cosDegrees = cos(r);
    float sinDegrees = sin(r);

    float x = (a.x * cosDegrees) + (a.y * sinDegrees);
    float y = (a.x * -sinDegrees) + (a.y * cosDegrees);

    return vec3(x, y, a.z);
}

vec3 rotate(vec3 a, vec3 b) {
  vec3 c = rotateX(a, b.x);
  c = rotateY(c, b.y);
  c = rotateZ(c, b.z);
  return c;
}

void main(void) {

  /* Shadow Map Calculations */
  float shadowDist = length(cameraCenter - vPos.xy); // Distance to max shadow radus
  float shadowValue;  // Shadow value for this pixel < 0 - 1 >
  if(shadowDist >= shadowMaxRadius) { shadowValue=0.; }
  else {
    float blend = 1.-min(1., max(0., (shadowDist+shadowMaxRadiusBlend)-shadowMaxRadius)/shadowMaxRadiusBlend);
    float sum = 0.;
    float siz = float(shadowTextureSize);
    for(float x=-2.5;x<=2.5;x+=1.25) {   // 4x4 (16) PCF shadow filtering
      for(float y=-2.5;y<=2.5;y+=1.25) {
        sum += vLightPos.z-texture2D(texture5, vLightPos.xy+vec2(x/siz,y/siz)).r>0.005?0.:1.;
      }
    }
    shadowValue = (sum/16.)*blend;
  }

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
  vec3 normal = normalize(rotate(vNormal, (((texNormal-vec3(.5))*2.)-vec3(0.,0.,1.))*qPI)); // Rotate face normal by ((normal texture - center offset) - up)

  /* Specular */
  vec3 specDir  = normalize(vPos-(-eyeCenter));
  vec3 specRef  = reflect(-aLightDirection, normal);
  float specCenter = pow(max(0., dot(specDir, -eyeDirection)), 12.);
  float specStr    = pow(max(0., dot(specRef, -eyeDirection)), 4.);
  float specular = texSpec*specStr*specCenter;

  /* Light & Shadow Values */
  vec3 aLight = mix(aShadowColor, aLightColor, shadowValue*max(0., dot(normal, -aLightDirection)));
  vec3 pLight = vec3(0.);

  /* Dynamic Light */
  for(int i=0;i<pMaxLights;i++) {
    if(!(i<pLightLength)) { break; }

    vec3 mag = (pLightPos[i]) - vPos;
    float dist = sqrt((mag.x*mag.x) + (mag.y*mag.y) + (mag.z*mag.z));

    if(dist < pLightRadius[i]) {
      pLight += pLightColor[i]*(1.-(dist/pLightRadius[i]));
    }
  }

  /* Finalize */
  if(dUVW.s > 0. && dUVW.s < 1. && dUVW.t > 0. && dUVW.t < 1. && dUVW.p > 0. && dUVW.p < 1. && dot(dNormal, vNormal) > .5) {
    gl_FragColor = vec4(texDiffuse.rgb*((aLight+pLight)+(shadowValue*specular*specularity*aLightColor)), texDiffuse.a);
  }
  else { discard; }

}