precision mediump float;

uniform sampler2D texture0;
uniform sampler2D texture1;
uniform sampler2D texture2;
uniform sampler2D texture3;

uniform int frame;
uniform int rbFrame;
uniform vec2 alpha;

varying vec3 vUV;

## IMPORT hsl

void main(void) {
  vec2 uv = (vUV.st*vec2(0.5,1.0))+vec2(1.0, 0.0)-vec2(float(frame)*0.1725, 1.0);
  if(uv.x > 1.0 || uv.x < 0.0) { discard; }
  vec4 gradTex = texture2D(texture1, uv);
  vec4 maskTex = texture2D(texture0, vUV.st);
  vec3 rba = texture2D(texture2, vUV.st).rgb;
  vec3 rbb = texture2D(texture3, vUV.st).rgb;

  vec4 colored = mix(vec4(rba, alpha.x), vec4(rbb, alpha.y), maskTex.r);
  gl_FragColor = vec4(hueShift(colored.rgb, float(rbFrame) * 0.073), colored.a * maskTex.a * gradTex.a);
}