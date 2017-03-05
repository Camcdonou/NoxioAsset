precision mediump float;

uniform sampler2D texture0;

varying vec3 vUV;

void main(void) {
  gl_FragColor = texture2D(texture0, vUV.st);
}