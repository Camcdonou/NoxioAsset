precision mediump float;

attribute vec3 position;
attribute vec3 texcoord;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;
uniform mat4 Mmatrix;

uniform vec3 transform;
uniform float rotation;
uniform float scale;

varying vec3 vUV;

vec3 rotateZ(vec3 a, float r) {
    float cosDegrees = cos(r);
    float sinDegrees = sin(r);

    float x = (a.x * cosDegrees) + (a.y * sinDegrees);
    float y = (a.x * -sinDegrees) + (a.y * cosDegrees);

    return vec3(x, y, a.z);
}

void main(void) {
  vec4 cPos = vec4((rotateZ(position, rotation)*scale)+transform, 1.0);
  vUV=texcoord;

  gl_Position = Pmatrix*Vmatrix*Mmatrix*cPos;
}