precision mediump float;
#define PI 3.1415926535897932384626433832795

uniform sampler2D texture0;

varying vec3 vPos;
varying vec2 vUV;

const float fogMin = 70.;
const float fogMax = 125.;

void main(void) {
  vec4 texDir = texture2D(texture0, vUV);
  
  float fog = 1.-min(1., max(0., length(vPos)-fogMin)/(fogMax-fogMin));

  gl_FragColor = vec4(texDir.rgb, texDir.a*fog);
}