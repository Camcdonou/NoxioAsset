precision mediump float;

uniform sampler2D texture0;

varying vec3 vPos;

uniform vec3 dPos;
uniform vec3 dNormal;
uniform float dSize;
uniform float dAngle;

uniform vec4 color;

mat3 rotateZ(float rad) {
    float c = cos(rad);
    float s = sin(rad);
    return mat3(
        c, s, 0.0,
        -s, c, 0.0,
        0.0, 0.0, 1.0
    );
}

void main(void) {
  vec3 rPos = dPos-vPos;
  rPos = rotateZ(dAngle) * rPos;
  vec3 dUVW = (rPos+vec3(0.5/dSize))*dSize;

  vec4 tex=vec4(texture2D(texture0, dUVW.st));

  if(dUVW.s > 0.0 && dUVW.s < 1.0 && dUVW.t > 0.0 && dUVW.t < 1.0 && dUVW.p > 0.0 && dUVW.p < 1.0) { gl_FragColor = tex*color; }
  else { discard; }
}