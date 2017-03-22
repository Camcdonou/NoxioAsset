precision mediump float;

uniform sampler2D texture0;
uniform sampler2D texture1;
uniform sampler2D texture5;

varying vec3 vPos;
varying vec3 vUV;
varying vec3 vNormal;
varying vec3 vLightPos;

uniform vec2 cameraCenter;

const   vec3 sourceAmbientColor=vec3(0.6, 0.6, 0.6);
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

void main(void) {  
  /* Flat Distance to Shadow Max Radius */
  vec2 fmag = cameraCenter - vPos.st;
  float fdist = sqrt((fmag.x*fmag.x)+(fmag.y*fmag.y));
  float shadowCoeff;
  if(fdist >= shadowMaxRadius) {
    shadowCoeff=0.0;
  }
  else {
    /* Shadow Map PCF */
    vec2 uvShadowMap=vLightPos.xy;
    float sum=0.0;
    vec2 duv;
    for(float pcfX=-1.5; pcfX<=1.5; pcfX+=1.0) {
      for(float pcfY=-1.5; pcfY<=1.5; pcfY+=1.0) {
        duv=vec2(pcfX/512.0, pcfY/512.0);
        sum+=texture2D(texture5, uvShadowMap+duv).r;
      }
    }
    sum/=16.0;
    shadowCoeff=1.0-smoothstep(0.003, 0.01, vLightPos.z-sum);
    shadowCoeff*=1.0-(min(shadowMaxRadiusBlend, max(0.0, fdist-(shadowMaxRadius-shadowMaxRadiusBlend)))/shadowMaxRadiusBlend);
  }
  /*float sum=0.0;
  vec2 duv;
  for(float pcfX=-1.5; pcfX<=1.5; pcfX+=1.0) {
    for(float pcfY=-1.5; pcfY<=1.5; pcfY+=1.0) {
      duv=vec2(pcfX/512.0, pcfY/512.0);
      sum+=texture2D(texture5, uvShadowMap+duv).r < vLightPos.z-0.01 ? 0.0 : 1.0;
    }
  }
  sum/=16.0;
  float shadowCoeff=sum;*/
  vec4 diffuse=texture2D(texture0, vUV.st);
  vec4 glow=texture2D(texture1, vUV.st);
  vec3 color;
  vec3 I;

  vec3 iAmbient=sourceAmbientColor*matAmbientColor;
  //vec3 iDiffuse=sourceDiffuseColor*matDiffuseColor*max(0., dot(vNormal, sourceDirection*-1.0));
  vec3 iDiffuse=sourceDiffuseColor*matDiffuseColor*min(max(0., dot(vNormal, sourceDirection*-1.0)),1.0); /* @FIXME turned off due to model normals being weird */

  /* Dynamic Light */
  vec3 lightColor = vec3(0.1, 0.1, 0.1);
  for(int i=0;i<64;i++) { /* @FIXME should be generated */
    if(!(i<pLightLength)) { break; }

    vec3 mag = (pLightPos[i]) - vPos;
    float dist = sqrt((mag.x*mag.x) + (mag.y*mag.y) + (mag.z*mag.z));

    if(dist < pLightRadius[i]) {
      lightColor += pLightColor[i]*(1.0-(dist/pLightRadius[i]));
    }
  }

  if(vUV.s > 0.0) {
    color = diffuse.rgb;
    I=iAmbient+((iDiffuse*shadowCoeff)+lightColor);
  }
  else {
    color = glow.rgb;
    I=vec3(1.0,1.0,1.0);
  }
  gl_FragColor = vec4(I*color, 1.); /*(vec4(vNormal, 1.0)*0.1) */
}