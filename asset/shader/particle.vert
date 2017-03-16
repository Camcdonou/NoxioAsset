precision mediump float;

attribute vec3 position;
attribute vec3 texcoord;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;
uniform mat4 Mmatrix;
uniform mat4 Dmatrix;

uniform vec3 transform;
uniform float scale;
uniform float rotation;

varying vec3 vPos;
varying vec3 vUV;

vec3 rotate(vec3 v, float r) {
    float cDegrees = r;
    float cosDegrees = cos(cDegrees);
    float sinDegrees = sin(cDegrees);

    float x = (v.x * cosDegrees) + (v.y * sinDegrees);
    float y = (v.x * -sinDegrees) + (v.y * cosDegrees);

    return vec3(x, y, v.z);
}

void main(void) {
  vec4 cPos = vec4((vec4(rotate(position, rotation)*scale, 1.0)*Dmatrix).xyz+transform, 1.0);
  vUV=texcoord;
  gl_Position = Pmatrix*Vmatrix*Mmatrix*cPos;
}