precision mediump float;
#define qPI 3.1415926535897932384626433832795*.25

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
varying vec3 vUV;       /* @TODO: Vec2? */
varying vec2 wUV;
varying vec3 vNormal;
varying vec3 vLightPos;

vec3 rotateX(vec3 a, float r) {
    float cosDegrees = cos(r);
    float sinDegrees = sin(r);

    float y = (a.y * cosDegrees) + (a.z * sinDegrees);
    float z = (a.y * -sinDegrees) + (a.z * cosDegrees);

    return vec3(a.x, y, z);
}

vec3 rotateY(vec3 a, float r) {
    float cosDegrees = cos(r);
    float sinDegrees = sin(r);

    float x = (a.x * cosDegrees) + (a.z * sinDegrees);
    float z = (a.x * -sinDegrees) + (a.z * cosDegrees);

    return vec3(x, a.y, z);
}

vec3 rotateZ(vec3 a, float r) {
    float cosDegrees = cos(r);
    float sinDegrees = sin(r);

    float x = (a.x * cosDegrees) + (a.y * sinDegrees);
    float y = (a.x * -sinDegrees) + (a.y * cosDegrees);

    return vec3(x, y, a.z);
}

vec3 rotate(vec3 a, vec3 b) {
  vec3 c = rotateX(a, b.x);
  c = rotateY(c, b.y);
  c = rotateZ(c, b.z);
  return c;
}

void main(void) {
  vPos = (rotateZ(position, rotation)*scale)+transform;
  vec4 cPos = vec4(vPos, 1.0);
  vec4 lightPos = Lmatrix*Omatrix*cPos;

  lightPos=PmatrixLight*lightPos;

  vec3 lightPosDNC=lightPos.xyz/lightPos.w;

  vLightPos=vec3(0.5,0.5,0.5)+lightPosDNC*0.5;
  vNormal=normalize(rotateZ(normal, rotation)); /* @TODO: Uneeded? */
  vUV=texcoord;
  wUV=rotate(vPos, (-vNormal.yxz*qPI)).st;
  gl_Position = Pmatrix*Vmatrix*Mmatrix*cPos;
}