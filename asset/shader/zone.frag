precision mediump float;

/* Texture Samples */
uniform sampler2D texture0;
uniform sampler2D texture1;

/* General */
uniform int  frame;
uniform vec3 color;
varying vec3 vUV;

void main(void) {

  float ff = float(frame);
  vec4 diffuse = texture2D(texture0, vUV.st+vec2(ff*0.0067, 0.0));
  vec4 gradient = texture2D(texture1, vUV.st);

  gl_FragColor = vec4(gradient.rgb+(diffuse.rgb*.25), gradient.a)*vec4(color, 1.);
}