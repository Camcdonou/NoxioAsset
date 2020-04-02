precision mediump float;

uniform sampler2D texture0;
uniform sampler2D texture6;   // Game World
uniform sampler2D texture7;   // UI
uniform sampler2D texture8;   // Sky
uniform sampler2D texture9;   // Game World Bloom
uniform sampler2D texture10;  // Game World Depth
uniform sampler2D texture11;  // Game World Bloom Depth

uniform float bloomTextureAspect; // To adjust the vertical/horizontal radius of bloom blurring
uniform float bloomTextureScale;  // To adjust for the amount texture space actually used by the fbo

varying vec2 vUVworld[3];
varying vec2 vUVui;
varying vec2 vUVsky;

void main(void) {
  vec4 worldSampA = texture2D(texture6, vUVworld[0]);
  vec4 worldSampB = texture2D(texture6, vUVworld[1]);
  vec4 worldSampC = texture2D(texture6, vUVworld[2]);

  vec4 world = (worldSampA+worldSampB+worldSampC)/3.; /* @TODO: Great Value MSAA / Should sample pixels in area based on fbo//actual resolution */
  vec4 ui = texture2D(texture7, vUVui);
  vec4 sky = texture2D(texture8, vUVsky);

  // Sky + World
  vec3 color = vec3((world.a*world.rgb)+((1.-world.a)*sky.rgb));

  // + UI
  color = ((1. - ui.a) * color) + (ui.rgb * ui.a);
  
  gl_FragColor = vec4(color, 1.);
}