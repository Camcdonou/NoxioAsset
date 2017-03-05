precision mediump float;

uniform sampler2D texture6;
uniform sampler2D texture7;

uniform vec3 textureProp; //Proportions

varying vec3 vUV;

void main(void) {
  vec2 vUVi = vec2(vUV.s, (-1.0*vUV.t))*textureProp.st; /* @FIXME Unknown why we need to render inverse y coords */
  vUVi.t -= textureProp.z;
  vec4 world = texture2D(texture6, vUVi);
  vec4 ui = texture2D(texture7, vUVi);
  vec4 color = ((1.0 - ui.a) * world) + (ui * ui.a);
  gl_FragColor = vec4(color.rgb, 1.0);
}