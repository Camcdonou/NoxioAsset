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

varying vec2 vUV;
varying float rainbowOffset;

## IMPORT rotate

void main(void) {
  /* Geom */
  vec4 cPos = vec4((rotate(rotate(position, rotation), offset)+transform)*scale, 1.0);

  /* Texture Coordinates */
  vUV=texcoord.st;
  rainbowOffset = offset.x;

  gl_Position = Pmatrix*Vmatrix*Mmatrix*cPos;
}