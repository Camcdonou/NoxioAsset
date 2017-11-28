precision mediump float;

uniform sampler2D texture0;
uniform sampler2D texture1;

uniform vec4 color;
uniform int frame;

varying vec3 vUV;

void main(void) {
  vec2 uv = (vUV.st*vec2(0.5,1.0))+vec2(1.0, 0.0)-vec2(float(frame)*0.13, 1.0);
  if(uv.x > 1.0 || uv.x < 0.0) { discard; }
  vec4 gradTex = texture2D(texture1, uv);
  vec4 maskTex = texture2D(texture0, vUV.st);
  vec4 tex = vec4(gradTex.rgb, maskTex.a*gradTex.a);
  gl_FragColor = tex*color;
}