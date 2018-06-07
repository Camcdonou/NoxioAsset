precision mediump float;

uniform sampler2D texture0;

uniform int frame;
uniform int totalSprites;
uniform int usedSprites;

uniform vec4 color;
uniform vec4 tone;

varying vec3 vUV;

void main(void) {
  vec4 tex = texture2D(texture0, vec2(vUV.x, (vUV.y/float(totalSprites)) + ((1./float(totalSprites)) * mod(float(frame), float(usedSprites)))));
  vec4 colored = mix(tone, color, tex.r);
  colored.a *= tex.a;
  gl_FragColor = colored;
}