precision mediump float;

attribute vec3 position;
attribute vec3 texcoord;
attribute vec3 normal;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;
uniform mat4 Mmatrix;

uniform vec3 transform;
uniform float rotation;
uniform float scale;

varying vec3 vPos;

## IMPORT rotateZ

void main(void) {
  vPos = (rotateZ(position, rotation)*scale)+transform;
  vec4 cPos = vec4(vPos, 1.0);
  gl_Position = Pmatrix*Vmatrix*Mmatrix*cPos;
}