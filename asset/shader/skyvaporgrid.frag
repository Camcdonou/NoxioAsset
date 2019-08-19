precision mediump float;
#define PI 3.1415926535897932384626433832795

uniform sampler2D texture0;
uniform sampler2D texture1;

uniform int frame;

varying vec2 vUV;

const float uvScale = 178.;

void main(void) {
  float ftime = float(frame);  // No implicit casting in glsl.

  vec4 texDir = texture2D(texture0, (vec2(ftime*0.000073, ftime*-0.000043)+vUV)*uvScale);
  float mask = pow(min(1., texture2D(texture1, vUV).r+.05),4.);

  float plasA = texture2D(texture1, (vec2(ftime*-0.000023, ftime*0.000043)+vUV)*43.).b;
  float plasB = texture2D(texture1, (vec2(ftime*-0.000007, ftime*-0.000013)+vUV)*37.).a;
  float plasC = texture2D(texture1, (vec2(ftime*0.000023, ftime*-0.000018)+(vUV*vec2(-1.,1.))*31.)).b;

  float plasma = pow((1.-max(0., sin((plasA+plasB+plasC)*PI))) * (1.-max(0., sin((plasA+plasB+plasC)*PI*.5))), 6.);

  gl_FragColor = vec4(texDir.rgb, texDir.a*plasma*mask);
}