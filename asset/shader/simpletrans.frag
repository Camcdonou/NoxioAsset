precision mediump float;

uniform sampler2D texture0;
uniform vec4 color;

varying vec3 vUV;

void main(void) {
  gl_FragColor = texture2D(texture0, vUV.st) * color;
}