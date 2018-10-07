precision mediump float;
#define PI 3.1415926535897932384626433832795

uniform sampler2D texture0;
uniform sampler2D texture1;

uniform int frame;

varying vec2 vUV;
varying float rainbowOffset;

void main(void) {
  float ftime = float(frame);  // No implicit casting in glsl.

  float texMask = texture2D(texture0, vUV).r;
  float texAlpha = texture2D(texture0, vUV).a;
  vec3  texColor = texture2D(texture1, (vUV * vec2(.33, 1.))+vec2(rainbowOffset, 0.)+(vec2(-.015*ftime, 0.))).rgb;

  vec4 comet = vec4(texColor, pow(texMask, 2.)*texAlpha);

  gl_FragColor = comet;
}