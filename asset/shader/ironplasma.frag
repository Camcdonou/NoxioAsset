precision mediump float;
#define PI 3.1415926535897932384626433832795

/* Texture Samples */
uniform sampler2D texture0;      // Edge
uniform sampler2D texture1;      // Multi
uniform sampler2D texture2;      // Mask
uniform sampler2D texture5;      // Shadowmap Depth Texture

/* General */
uniform int  frame;
varying vec3 vPos;
varying vec2 wUV;
varying vec2 vUV;
varying vec3 vNormal;

## IMPORT rotateX
## IMPORT rotateY
## IMPORT rotateZ
## IMPORT axisAngle

void main(void) {

  /* Texture Samples */
  float ff = float(frame);
  vec2  gt = vec2(ff*0.00147, .5);
  vec3 mask       = texture2D(texture2, -vUV).rgb;
  float multiR     = texture2D(texture1, (wUV+vec2(ff*0.00113, ff*0.00097))*1.).r;
  float multiG     = texture2D(texture1, (wUV+vec2(-ff*0.00013, ff*0.00267))*1.).g;
  float multiB     = texture2D(texture1, (wUV+vec2(ff*0.00211, -ff*0.00143))*1.).b;
  float multiA     = texture2D(texture1, (wUV+vec2(-ff*0.00171, -ff*0.00123)*1.)*-1.).r; /* @TODO: Yeah I know... remind me to add an A channel to it */
  vec4  texGlowA   = vec4(texture2D(texture0, gt).rgb, .1);
  vec4  texGlowB   = vec4(texture2D(texture0, gt+vec2(.5, 0.)).rgb, 1.);
  vec4  texGlowC   = vec4(texture2D(texture0, gt).rgb, .2);

  float sum = multiR + multiG + multiB + multiA;
  float plasGlow = pow(1.-(sin(sum*PI)*(1.-sin(sum*(PI/2.))*1.-sin(sum*(PI/3.)))), 16.);
  
  float blend = min(max(0.0001, plasGlow), 1.);
  vec4 glow = mix(mix(texGlowA, texGlowB, min(max(0.0001, blend*16.), 1.)), vec4((texGlowC.rgb+vec3(.15))*((sin(ff*.0127)*.25)+1.5), texGlowC.a), blend);
  glow.a *= mask.r;

  /* Finalize */
  gl_FragColor = vec4(glow.rgb, min(1., glow.a+mask.g));
}