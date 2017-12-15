precision mediump float;

attribute vec3 position;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;
uniform mat4 Mmatrix;

uniform vec3 transform;

void main(void) {
  vec4 cPos = vec4(position+transform, 1.0);
  gl_Position = Pmatrix*Vmatrix*Mmatrix*cPos;
}