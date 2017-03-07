precision mediump float;

uniform sampler2D texture0;
uniform vec3 color;
uniform int index;

varying vec3 vUV;

void main(void) {
  int x=0, y=0, i=index;
  for(int j=0;j<8;j++) { if(i<16) { break; } i-=16; y++; }
  x=i;
  float d = texture2D(texture0, (vUV.st*vec2(0.0625, 0.125))+vec2(0.0625*float(x),0.125*float(y))).r;
  vec4 ss = vec4(smoothstep(0.35, 0.5, d));
  gl_FragColor = ss*vec4(color,1.0);
}