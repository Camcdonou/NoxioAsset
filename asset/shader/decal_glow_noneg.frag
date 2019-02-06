precision mediump float;

uniform sampler2D texture0;

varying vec3 vPos;

uniform vec3 dPos;
uniform vec3 dNormal;
uniform float dSize;
uniform float dAngle;

uniform vec4 color;

## IMPORT rotateZ

void main(void) {
  vec3 rPos = dPos-vPos;
  rPos = rotateZ(rPos, -dAngle);
  vec3 dUVW = (rPos+vec3(0.5/dSize))*dSize;

  vec4 tex=vec4(texture2D(texture0, dUVW.st));

  if(dUVW.s > 0.0 && dUVW.s < 1.0 && dUVW.t > 0.0 && dUVW.t < 1.0 && dUVW.p > 0.425 && dUVW.p < 0.55) { gl_FragColor = tex*color; }
  else { discard; }
}