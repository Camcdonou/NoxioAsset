precision mediump float;

uniform sampler2D texture0;

uniform vec4 color;

varying vec3 vUV;

void main(void) {
  vec4 tex = texture2D(texture0, vUV.st)*color;
  gl_FragColor = tex;
}