precision mediump float;

attribute vec3 position;

uniform vec3 transform;

uniform mat4 Pmatrix;
uniform mat4 Lmatrix;
uniform mat4 Omatrix;

varying float vDepth;

void main(void) {
  vec4 cPos = Pmatrix*Lmatrix*Omatrix*vec4((position+transform), 1.0);
  float zBuf=cPos.z/cPos.w;
  vDepth=0.5+zBuf*0.5;
  gl_Position=cPos;
}