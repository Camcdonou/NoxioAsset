precision mediump float;

uniform sampler2D texture0;
uniform sampler2D texture6;   // Game World
uniform sampler2D texture7;   // UI
uniform sampler2D texture8;   // Sky
uniform sampler2D texture9;   // Game World Bloom
uniform sampler2D texture10;  // Game World Depth
uniform sampler2D texture11;  // Game World Bloom Depth

uniform float bloomTextureAspect; // To adjust the vertical/horizontal radius of bloom blurring
uniform float bloomTextureScale;  // To adjust for the amount texture space actually used by the fbo

varying vec2 vUVworld[3];
varying vec2 vUVui;
varying vec2 vUVsky;
varying vec2 vUVbloom;

uniform vec2 bloomTexel;
uniform float bloomScale;
const int bloomSamples = 6;
const float bloomDepthBias = .00025;

vec4 bloomBlur() {
  vec4 sum = vec4(0.);
  vec2 gaussScale = bloomTexel*bloomScale;
  for(int i=-bloomSamples;i<=bloomSamples;i++) {
    for(int j=-bloomSamples;j<=bloomSamples;j++) {
      vec2 vUVoffset = gaussScale*vec2(float(i),float(j));
      vec4 worldDepthSamp = texture2D(texture10, vUVworld[0] + vUVoffset);
      vec4 bloomDepthSamp = texture2D(texture11, vUVbloom + vUVoffset);
      vec4 bloomSamp = texture2D(texture9, vUVbloom + vUVoffset);
      sum += worldDepthSamp.r+bloomDepthBias>=bloomDepthSamp.r?bloomSamp:vec4(0.,0.,0.,0.);
    }
  }
  return sum/pow(float(bloomSamples)*2., 1.85);
}

void main(void) {
  vec4 worldSampA = texture2D(texture6, vUVworld[0]);
  vec4 worldSampB = texture2D(texture6, vUVworld[1]);
  vec4 worldSampC = texture2D(texture6, vUVworld[2]);

  vec4 world = (worldSampA+worldSampB+worldSampC)/3.; /* @TODO: Great Value MSAA / Should sample pixels in area based on fbo//actual resolution */
  vec4 ui = texture2D(texture7, vUVui);
  vec4 sky = texture2D(texture8, vUVsky);
  vec4 bloom = bloomBlur();

  // Sky + World
  vec3 color = vec3((world.a*world.rgb)+((1.-world.a)*sky.rgb));

  // + Bloom
  color = clamp(color + (bloom.rgb*bloom.a), vec3(0.), vec3(1.));

  // + UI
  color = ((1. - ui.a) * color) + (ui.rgb * ui.a);
  
  gl_FragColor = vec4(color, 1.);
}