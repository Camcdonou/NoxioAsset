precision mediump float;
#define PI 3.1415926535897932384626433832795

/* Texture Samples */
uniform sampler2D texture2;      // Edge
uniform sampler2D texture3;      // Multi

/* General */
uniform int  frame;
varying vec3 vPos;
varying vec2 vUV;
varying vec2 wUV;

## IMPORT plasma

void main(void) {
  /* Texture Samples */
  vec3 glow = plasma(texture2, texture3, wUV, 2.);

  /* Finalize */
  if(vUV.s >= 0.) { discard; }
  else { gl_FragColor = vec4(glow, 1.); }
}