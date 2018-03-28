precision mediump float;

uniform sampler2D texture0;

uniform vec4 color;
uniform vec4 tone;

varying vec3 vUV;

void main(void) {
  vec4 tex = texture2D(texture0, vUV.st);
  vec4 colored = mix(tone, color, tex.r);
  colored.a *= tex.a;
  gl_FragColor = colored;
}