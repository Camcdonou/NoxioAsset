precision mediump float;

uniform sampler2D texture0;
uniform vec4 color;

varying vec3 vUV;

void main(void) {
  float a = texture2D(texture0, vUV.st).r;
  gl_FragColor = vec4(color.rgb, a*color.a);
}