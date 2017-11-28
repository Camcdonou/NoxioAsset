precision mediump float;

uniform sampler2D texture0;
uniform sampler2D texture1;

uniform vec4 color;
uniform int frame;

varying vec3 vUV;

void main(void) {
  vec2 uv = (vUV.st*vec2(4.0,2.0))+vec2(0.01*float(frame), 0.12*float(frame));
  vec4 fiya = texture2D(texture1, uv);
  vec4 tex = vec4(fiya.rgb, texture2D(texture0, vUV.st).a*fiya.a);
  gl_FragColor = tex*color;
}