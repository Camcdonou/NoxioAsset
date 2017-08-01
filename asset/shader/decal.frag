precision mediump float;

uniform vec3 dPos;

varying vec3 vPos;

void main(void) {
  vec3 fmag = vPos - dPos;
  float dist = sqrt((fmag.x*fmag.x)+(fmag.y*fmag.y)+(fmag.z*fmag.z));
  if(dist < 2.0) { gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0); }
  else { gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0); }
}