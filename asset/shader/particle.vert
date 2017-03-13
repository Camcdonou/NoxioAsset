precision mediump float;

attribute vec3 position;
attribute vec3 texcoord;
attribute vec3 normal;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;
uniform mat4 Mmatrix;
uniform mat4 Dmatrix;

uniform mat4 Lmatrix;
uniform mat4 PmatrixLight;
uniform mat4 Omatrix;

uniform vec3 transform;

varying vec3 vPos;
varying vec3 vUV;
varying vec3 vNormal;
varying vec3 vLightPos;

void main(void) {
  vPos = (vec4(position*2.0, 1.0)*Dmatrix).xyz+transform;
  vec4 cPos = vec4(vPos, 1.0);
  vec4 lightPos = Lmatrix*Omatrix*cPos;

  lightPos=PmatrixLight*lightPos;

  vec3 lightPosDNC=lightPos.xyz/lightPos.w;

  vLightPos=vec3(0.5,0.5,0.5)+lightPosDNC*0.5;
  vNormal=normal;
  vUV=texcoord;
  gl_Position = Pmatrix*Vmatrix*Mmatrix*cPos;
}