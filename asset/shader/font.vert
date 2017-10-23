precision mediump float;

attribute vec3 position;
attribute vec3 texcoord;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;

uniform vec2 transform;
uniform vec2 size;

uniform vec2 fUV;
uniform vec2 fST;

varying vec3 vUV;

void main(void) {
  vec4 cPos = vec4((position*vec3(size, 1.0))+vec3(transform, -0.5), 1.0);
  vUV=vec3(fUV+(texcoord.st*fST), texcoord.z);
  gl_Position = Pmatrix*Vmatrix*cPos;
}