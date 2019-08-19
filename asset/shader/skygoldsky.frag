precision mediump float;
#define PI 3.1415926535897932384626433832795

uniform sampler2D texture0;

varying vec2 vUV;

void main(void) {
  vec4 texDir = texture2D(texture0, vUV);
  gl_FragColor = texDir;
}