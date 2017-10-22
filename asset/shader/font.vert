precision mediump float;

attribute vec3 position;
attribute vec3 texcoord;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;

uniform vec2 transform;
uniform float fontSize;

varying vec3 vUV;

void main(void) {
  vec4 cPos = vec4((position*fontSize)+vec3(transform, -0.5), 1.0);
  vUV=texcoord;
  gl_Position = Pmatrix*Vmatrix*cPos;
}