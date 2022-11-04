precision mediump float;

attribute vec3 position;
attribute vec3 texcoord;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;
uniform mat4 Mmatrix;

uniform vec3 transform;
uniform vec3 scale; /* Change to size */

uniform int frame;

varying vec2 vUV;
varying float ffo;

## IMPORT rotateZ

void main(void) {
  float ff = float(frame);
  vec3 cs = scale * (1.0 + (0.1 * sin(ff * 0.05)));
  float r = ff * 0.032;
  vec4 cPos = vec4((rotateZ(position,r)*cs)+transform, 1.);

  vUV=texcoord.st;
  gl_Position = Pmatrix*Vmatrix*Mmatrix*cPos;
}