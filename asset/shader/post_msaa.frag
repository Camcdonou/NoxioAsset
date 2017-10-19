precision mediump float;

uniform sampler2D texture0;
uniform sampler2D texture6;
uniform sampler2D texture7;
uniform sampler2D texture8;

varying vec2 vUVworld[3];
varying vec2 vUVui;
varying vec2 vUVsky;

void main(void) {
  vec4 worldSampA = texture2D(texture6, vUVworld[0]);
  vec4 worldSampB = texture2D(texture6, vUVworld[1]);
  vec4 worldSampC = texture2D(texture6, vUVworld[2]);

  vec4 world = (worldSampA+worldSampB+worldSampC)/3.0; /* @FIXME Great Value MSAA */
  vec4 ui = texture2D(texture7, vUVui);
  vec4 sky = texture2D(texture8, vUVsky);

  vec4 color = ((1.0 - ui.a) * world) + (ui * ui.a);
  color.a = min(1.0, ui.a+world.a);
  
  gl_FragColor = vec4((color.a*color.rgb)+((1.0-color.a)*sky.rgb), 1.0);
}