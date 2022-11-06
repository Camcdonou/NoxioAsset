precision mediump float;
precision mediump int;
#define PI 3.1415926535897932384626433832795

/* Texture Samples */
uniform sampler2D texture0;      // Multi Diff

uniform int frame;

/* General */
varying vec2 sCenter;
varying vec2 sPos;
varying vec2 vUV;

void main(void) {
  /* Texture Samples */
  float ff = float(frame);
  float multiR     = texture2D(texture0, (vUV+vec2(ff*0.00113, ff*0.00097))).r;
  float multiG     = texture2D(texture0, (vUV+vec2(-ff*0.00013, ff*0.00267))).g;
  float multiB     = texture2D(texture0, (vUV+vec2(ff*0.00211, -ff*0.00143))).b;
  float multiA     = texture2D(texture0, (vUV+vec2(-ff*0.00171, -ff*0.00123))*-1.).r; /* Yeah I know... remind me to add an A channel to it */

  float sum = multiR + multiG + multiB + multiA;
  float plasGlow = pow(1.-(sin(sum*PI)*(1.-sin(sum*(PI/2.))*1.-sin(sum*(PI/3.)))), 16.);

  vec4 colorA = vec4(0.0, 0.0, 0.0, 1.0);
  vec4 colorB = vec4(1.0, 1.0, 1.0, 1.0 + min(1., max(0.0001, plasGlow)));
  vec4 colorC = vec4(1.0, 1.0, 1.0, 0.0);

  float scalarA;
  float scalarB;
  float dist = distance(sCenter, sPos);
  if(dist < 0.7) {
    scalarA = 0.;
    scalarB = 0.;
  }
  else {
    if(dist < .75) {
      scalarA = (dist-.7)/.05;
      scalarB = 0.;
    }
    else {
      scalarA = 1.;
      scalarB = pow((dist-.75)/.25, .25);
    }
  }
  /* Finalize */
  vec4 inv = mix(colorA, mix(colorB, colorC, scalarB), scalarA);
  inv.r = 1. - inv.r;
  inv.g = 1. - inv.g;
  inv.b = 1. - inv.b;
  gl_FragColor = inv;
}