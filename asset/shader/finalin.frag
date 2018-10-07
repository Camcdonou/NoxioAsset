precision mediump float;
#define PI 3.1415926535897932384626433832795

uniform sampler2D texture0;
uniform sampler2D texture1;
uniform sampler2D texture2;

uniform int frame;

varying vec2 vUV;

void main(void) {
  float ftime = float(frame);  // No implicit casting in glsl.

  float texMask = texture2D(texture2, vUV).g;
  vec4  texColor = texture2D(texture1, vUV + vec2(ftime*.0001, 0.));

  float texMaskA = texture2D(texture0, (vUV * vec2(6., 1.)) + vec2(ftime*.0009, 0.)).r;
  float texMaskB = texture2D(texture0, (vUV * vec2(5., 1.)) + vec2(-ftime*.0004, 0.)).g;
  float texMaskC = texture2D(texture0, (vUV * vec2(5., 1.)) + vec2(ftime*.0003, 0.)).b;
  float texMaskD = texture2D(texture0, (vUV * vec2(6., 1.)) + vec2(-ftime*.0007, 0.)).a;

  float noise = min(1., max(0., (texMaskA + texMaskB + texMaskC + texMaskD)-1.5));

  vec4 neb = vec4(texColor.rgb, texColor.a * texMask * noise);

  gl_FragColor = neb;
}