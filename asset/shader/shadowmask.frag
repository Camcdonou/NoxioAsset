precision mediump float;

uniform sampler2D texture0;      // Alpha of this texture is the mask

varying float vDepth;
varying vec2 vUV;               // Uses mesh UV's not world UV's.

void main(void) {
  float texMask = texture2D(texture0, vec2(vUV.x, -vUV.y)).a;
  if(texMask < 0.5) { discard; }
  gl_FragColor=vec4(vDepth, 0.,0.,1.);

}