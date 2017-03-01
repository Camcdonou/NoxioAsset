precision mediump float;

uniform sampler2D texture0;
uniform int index;

varying vec3 vUV;

void main(void) {
  int x=0, y=0, i=index;
  for(int j=0;j<8;j++) { if(i<=16) { break; } i-=16; y++; }
  x=i;
  
  gl_FragColor = texture2D(texture0, (vUV.st*vec2(-0.0625, -0.125))+vec2(0.0625*float(x),0.125*float(y-7)));
}