precision mediump float;
#define PI 3.1415926535897932384626433832795

attribute vec3 position;
attribute vec3 texcoord;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;
uniform mat4 Mmatrix;

uniform vec3 transform;
uniform vec3 rotation;
uniform vec3 offset; /* Rotational offset */
uniform float scale;

uniform int frame;

varying vec3 vPos;
varying vec2 vUV;

const int mFrames = 9000;
const float mDist = 350.;

## IMPORT rotate

void main(void) {
  float ftime = float(frame);  // No implicit casting in glsl.

  float mov = mod(float(frame), float(mFrames)) * (mDist/float(mFrames));

  /* Geom */
  vec4 cPos = vec4((rotate(rotate(position, rotation), offset)+transform)*scale, 1.0);
  cPos.y += mov;
  vPos = cPos.xyz;

  /* Texture Coordinates */
  vUV=texcoord.st;

  gl_Position = Pmatrix*Vmatrix*Mmatrix*cPos;
}