precision mediump float;
#define PI 3.1415926535897932384626433832795

attribute vec3 position;
attribute vec3 texcoord;
attribute vec3 normal;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;
uniform mat4 Mmatrix;

uniform mat4 Lmatrix;
uniform mat4 PmatrixLight;
uniform mat4 Omatrix;

uniform vec3 transform;
uniform vec3 angle;
uniform float scale;

varying vec3 vPos;
varying vec2 vUV;
varying vec3 vNormal;
varying vec3 vLightPos;

## IMPORT rotate

void main(void) {
  /* Position */
  vPos = (rotate(position, angle)*scale)+transform; 
  vec4 cPos = vec4(vPos, 1.);

  /* Shadow & Light */
  vec4 lightPos = Lmatrix*Omatrix*cPos;
  lightPos=PmatrixLight*lightPos;
  vec3 lightPosDNC=lightPos.xyz/lightPos.w;
  vLightPos=vec3(.5)+lightPosDNC*.5;

  /* Geom Normal */
  vNormal=normalize(rotate(normal, angle));

  /* Texture Coordinates */
  vUV=texcoord.st;

  /* Final */
  gl_Position = Pmatrix*Vmatrix*Mmatrix*cPos;
}