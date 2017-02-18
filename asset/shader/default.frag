precision mediump float;

uniform sampler2D texture0;
uniform sampler2D texture5;

varying vec3 vPos;
varying vec3 vUV;
varying vec3 vNormal;
varying vec3 vLightPos;

const vec3 sourceAmbientColor=vec3(0.8, 0.8, 0.8);
const vec3 sourceDiffuseColor=vec3(1.0, 1.0, 1.0);
uniform vec3 sourceDirection;

const vec3 matAmbientColor=vec3(0.3, 0.3, 0.3);
const vec3 matDiffuseColor=vec3(1.0, 1.0, 1.0);
const float matShininess=10.0;

uniform int pLightLength;
uniform vec3 pLightPos[64];
uniform vec3 pLightColor[64];
uniform float pLightRadius[64];

void main(void) {
  vec2 uvShadowMap=vLightPos.xy;

  /* PCF */
  float sum=0.0;
  vec2 duv;
  for(float pcfX=-1.5; pcfX<=1.5; pcfX+=1.0) {
    for(float pcfY=-1.5; pcfY<=1.5; pcfY+=1.0) {
      duv=vec2(pcfX/512.0, pcfY/512.0);
      sum+=texture2D(texture5, uvShadowMap+duv).r;
    }
  }
  sum/=16.0;
  float shadowCoeff=1.0-smoothstep(0.003, 0.01, vLightPos.z-sum);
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

  vec3 color=vec3(texture2D(texture0, vUV.st));
  vec3 iAmbient=sourceAmbientColor*matAmbientColor;
  vec3 iDiffuse=sourceDiffuseColor*matDiffuseColor*max(0., dot(vNormal, sourceDirection*-1.0));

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

  vec3 I=iAmbient+((iDiffuse*shadowCoeff)+lightColor);
  gl_FragColor = vec4(I*color, 1.); /*(vec4(vNormal, 1.0)*0.1) */
}