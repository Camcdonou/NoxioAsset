precision mediump float;
precision mediump int;

attribute vec3 position;

uniform int frame;
uniform vec2 cameraCenter;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;
uniform mat4 Mmatrix;

uniform vec3 transform;
uniform float scale;

varying vec2 sCenter;
varying vec2 sPos;
varying vec2 vUV;

vec3 rotateZ(vec3 a, float r) {
    float cosDegrees = cos(r);
    float sinDegrees = sin(r);

    float x = (a.x * cosDegrees) + (a.y * sinDegrees);
    float y = (a.x * -sinDegrees) + (a.y * cosDegrees);

    return vec3(x, y, a.z);
}

void main(void) {
  float rescale = 1.05+(sin(float(frame)*.062)*.02);

  vec4 cPos = vec4((position*(scale*rescale))+transform, 1.);

  mat4 Smatrix = mat4(2.747476100921631, 0, 0, 0, 0, 2.747476100921631, 0, 0, 0, 0, -1.0317460298538208, -1, 0, 0, -2.0317461490631104, 0);

  vec4 nani = Pmatrix*Vmatrix*Mmatrix*vec4(transform, 1.);

  sCenter = (Smatrix*Vmatrix*Mmatrix*vec4(transform, 1.)).xy;
  sPos = (Smatrix*Vmatrix*Mmatrix*vec4(position+transform, 1.)).xy;

  vUV=(Smatrix*Vmatrix*Mmatrix*vec4(position, 1.)).xy-sCenter;

  vec4 vored = Pmatrix*Vmatrix*Mmatrix*cPos;
  vored.z = nani.z; vored.w = nani.w;
  gl_Position = vored;
}

/* @TODO: OPTIMIZE, lots of duplicate/uneeded math */