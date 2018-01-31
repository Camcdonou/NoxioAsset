precision mediump float;
precision mediump int;
#define PI 3.1415926535897932384626433832795

/* Texture Samples */
uniform sampler2D texture0;      // Mask
uniform sampler2D texture1;      // Multi-Dif

/* General */
uniform int  frame;
varying vec3 vPos;
varying vec2 vUV;

uniform vec2  cameraCenter;
uniform vec3  eyeCenter;
uniform vec3  eyeDirection;

void main(void) {
  /* Texture Samples */
  float ff = float(frame);
  vec2  gt = vec2(ff*0.00147, .5);
  float texMask    = mix(texture2D(texture0, vUV).r, texture2D(texture0, vUV).b, sin(ff*.055));
  float texGrad    = mix(texture2D(texture0, vUV).g, texture2D(texture0, vUV).a, sin(ff*.055));
  float multiR     = texture2D(texture1, (1.375*vUV)+vec2(ff*0.00113, ff*0.00097)).r;
  float multiG     = texture2D(texture1, (1.4*vUV)+vec2(-ff*0.00013, ff*0.00267)).g;
  float multiB     = texture2D(texture1, (1.45*vUV)+vec2(ff*0.00211, -ff*0.00143)).b;
  float multiA     = texture2D(texture1, (1.5*vUV)+(vec2(-ff*0.00171, -ff*0.00123))*-1.).r; /* Yeah I know... remind me to add an A channel to it */

  float sum = multiR + multiG + multiB + multiA;
  float plasGlow = pow(1.-(sin(sum*PI)*(1.-sin(sum*(PI/2.))*1.-sin(sum*(PI/3.)))), 16.);

  vec4 colorA = vec4(1.0, 1.0, 1.0, 1.0);
  vec4 colorB = vec4(vec3(min(1., max(0.0001, plasGlow))), 1.);
  vec4 colorC = vec4(0.0, 0.0, 0.0, 1.0);

  /* Finalize */
  gl_FragColor = mix(mix(colorC, colorB, texGrad), colorA, texMask);
}