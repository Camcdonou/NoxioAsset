precision mediump float;

/* Texture Samples */
uniform sampler2D texture0;
uniform sampler2D texture1;

/* General */
uniform vec3 color;
varying vec2 vUV;
varying float ffo;

void main(void) {

  vec4 diffuse = texture2D(texture0, vUV+vec2(ffo*0.0067, 0.0));
  vec4 gradient = texture2D(texture1, vUV);

  gl_FragColor = vec4(gradient.rgb+(diffuse.rgb*.25), gradient.a)*vec4(color, 1.);
}