precision mediump float;
#define PI 3.1415926535897932384626433832795

uniform sampler2D texture0;
uniform sampler2D texture1;
uniform sampler2D texture2;

uniform int frame;

varying vec2 vUV;

void main(void) {
  float ftime = float(frame);  // No implicit casting in glsl.

  vec4  texSky = texture2D(texture0, vUV);
  float texSkyMask = texture2D(texture1, vUV).r;
  float texStarMask = texture2D(texture2, ((vUV*9.55)+(vec2(-0.00077*ftime, -0.00027*ftime)))).r;
  float texStarTwink = texture2D(texture2, ((vUV*3.33)+(vec2(0.00033*ftime, 0.00055*ftime)))).g;
  float star = texStarMask;
  float twink = pow(texStarTwink, 2.);
  vec4 space = vec4(mix(texSky.rgb, vec3(star), pow(twink*star, 0.75) * 1.5), texSkyMask);

  gl_FragColor = space;
}