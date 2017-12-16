precision mediump float;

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
uniform float rotation;
uniform float scale;

varying vec3 vPos;
varying vec3 vUV;
varying vec3 vNormal;
varying vec3 vLightPos;

vec3 rotateZ(vec3 a, float r) {
    float cosDegrees = cos(r);
    float sinDegrees = sin(r);

    float x = (a.x * cosDegrees) + (a.y * sinDegrees);
    float y = (a.x * -sinDegrees) + (a.y * cosDegrees);

    return vec3(x, y, a.z);
}

void main(void) {
  vPos = (rotateZ(position, rotation)*scale)+transform;
  vec4 cPos = vec4(vPos, 1.0);
  vec4 lightPos = Lmatrix*Omatrix*cPos;

  lightPos=PmatrixLight*lightPos;

  vec3 lightPosDNC=lightPos.xyz/lightPos.w;

  vLightPos=vec3(0.5,0.5,0.5)+lightPosDNC*0.5;
  vNormal=rotateZ(normal, rotation);
  vUV=texcoord;
  gl_Position = Pmatrix*Vmatrix*Mmatrix*cPos;
}