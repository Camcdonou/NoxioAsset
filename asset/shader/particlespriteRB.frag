precision mediump float;

uniform sampler2D texture0;
uniform sampler2D texture1;
uniform sampler2D texture2;

uniform int frame;
uniform int totalSprites;
uniform int usedSprites;

uniform int rbFrame; /* oof */
uniform vec2 alpha;

varying vec3 vUV;

## IMPORT hsl

void main(void) {
  vec4 tex = texture2D(texture0, vec2(vUV.x, (vUV.y/float(totalSprites)) + ((1./float(totalSprites)) * mod(float(frame), float(usedSprites)))));
  vec3 rba = texture2D(texture1, vUV.st).rgb;
  vec3 rbb = texture2D(texture2, vUV.st).rgb;
  vec4 colored = mix(vec4(rba, alpha.x), vec4(rbb, alpha.y), tex.r);
  gl_FragColor = vec4(hueShift(colored.rgb, float(rbFrame) * 0.073), colored.a * tex.a);
}