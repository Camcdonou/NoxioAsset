precision mediump float;
precision mediump int;
#define PI 3.1415926535897932384626433832795

attribute vec3 position;
attribute vec3 texcoord;

uniform int frame;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;
uniform mat4 Mmatrix;

uniform vec3 transform;
uniform float rotation;
uniform float scale;

varying vec3 vPos;
varying vec2 vUV;

## IMPORT rotate

void main(void) {
  /* Position */
  float ff = float(frame);

  vec3 fullRot = vec3(ff*.00023, ff*.00247, ff*.00353 + rotation);
  float fullScale = scale * (1. + (.05*sin(ff*.00438)));

  vPos = (rotate(position, fullRot)*fullScale)+transform;
  vec4 cPos = vec4(vPos, 1.);

  /* Texture Coordinates */
  vUV=texcoord.st;

  /* Final */
  gl_Position = Pmatrix*Vmatrix*Mmatrix*cPos;
}