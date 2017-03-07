precision mediump float;

uniform sampler2D texture6;
uniform sampler2D texture7;

varying vec2 vUVworld;
varying vec2 vUVui;

void main(void) {
  vec4 world = texture2D(texture6, vUVworld);
  vec4 ui = texture2D(texture7, vUVui);
  vec4 color = ((1.0 - ui.a) * world) + (ui * ui.a);
  gl_FragColor = vec4(color.rgb, 1.0);
}