precision mediump float;

uniform sampler2D texture0;

varying vec3 vPos;
varying vec3 vUV;
varying vec3 vNormal;
varying vec3 vLightPos;

void main(void) {
  gl_FragColor = texture2D(texture0, vUV.st);
}