precision mediump float;
#define PI 3.1415926535897932384626433832795

attribute vec3 position;
attribute vec3 texcoord;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;
uniform mat4 Mmatrix;
uniform mat4 Dmatrix;

uniform vec3 transform;
uniform float scale;
uniform vec3 angle;

varying vec3 vPos;
varying vec3 vUV;

## IMPORT rotateX
## IMPORT rotateY
## IMPORT rotateZ

void main(void) {
  vec3 hacky = rotateX(rotateZ(rotateY(position, angle.x), angle.y), -angle.z);

  vec4 cPos = vec4((hacky*scale)+transform, 1.0);
  vUV=texcoord;
  gl_Position = Pmatrix*Vmatrix*Mmatrix*cPos;
}