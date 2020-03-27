precision mediump float;

uniform sampler2D texture0;
uniform sampler2D texture1;
uniform sampler2D texture2;
uniform sampler2D texture3;
uniform sampler2D texture4;

uniform int time;

varying vec3 vUV;

void main(void) {
  float ftime = float(time);  // No implicit casting in glsl. 

  /* Background */
  vec3  samp0 = texture2D(texture0, vUV.st).rgb;
  float samp1 = texture2D(texture2, (vUV.st*3.0+(vec2(0.00137*ftime, 0.00057*ftime)))).a;  
  float samp2 = texture2D(texture3, (vUV.st*5.5+(vec2(-0.00023*ftime, -0.00015*ftime)))).r;
  
  float star = min(pow(samp2*2., 2.),1.)*0.5;
  vec4 space = vec4(mix(samp0, vec3(star), samp1*star), 1.0);

  /* Foreground */
  float samp3a = texture2D(texture1, ((vUV.st*vec2(0.5,1.0))+vec2(-0.00047*ftime,0.0))).r;
  float samp3b = texture2D(texture1, ((vUV.st*vec2(0.5,1.0))+vec2(-0.00083*ftime,0.0))).g;
  float samp3c = texture2D(texture1, ((vUV.st*vec2(0.5,1.0))+vec2(-0.00016*ftime,0.0))).b;

  vec3  samp4 = texture2D(texture2, (vUV.st+vec2(0.0023*ftime, -0.0037*ftime))).rgb;
  float samp5 = texture2D(texture4, (vUV.st*1.5+(vec2(0.0043*ftime, -0.0025*ftime)))).r;
  float samp6 = texture2D(texture4, (vUV.st*1.3+(vec2(-0.0023*ftime, 0.0033*ftime)))).g;
  float samp7 = texture2D(texture4, (vUV.st*1.1+(vec2(-0.0026*ftime, -0.0015*ftime)))).b;
  float samp8 = texture2D(texture4, (vUV.st*1.4+(vec2(0.0033*ftime, 0.0042*ftime)))).r;

  vec4 lines = vec4(samp4, min(samp3a+samp3b+samp3c, 1.0)*((samp5/samp6)*(samp7/samp8)));

  gl_FragColor = vec4(mix(space.rgb, lines.rgb, lines.a), 1.0);
}