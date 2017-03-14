precision mediump float;

attribute vec3 position;
attribute vec3 texcoord;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;
uniform mat4 Mmatrix;
uniform mat4 Dmatrix;

uniform vec3 transform;
uniform float scale;

varying vec3 vPos;
varying vec3 vUV;

void main(void) {
  vec4 cPos = vec4((vec4(position*scale, 1.0)*Dmatrix).xyz+transform, 1.0);
  vUV=texcoord;
  gl_Position = Pmatrix*Vmatrix*Mmatrix*cPos;
}