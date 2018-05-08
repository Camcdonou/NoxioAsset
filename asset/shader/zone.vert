precision mediump float;

attribute vec3 position;
attribute vec3 texcoord;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;
uniform mat4 Mmatrix;

uniform vec3 transform;
uniform vec3 scale; /* Change to size */

varying vec3 vUV;

void main(void) {
  vec4 cPos = vec4((position*scale)+transform, 1.);
  vUV=texcoord*vec3(scale.x, -1., 1.);
  gl_Position = Pmatrix*Vmatrix*Mmatrix*cPos;
}