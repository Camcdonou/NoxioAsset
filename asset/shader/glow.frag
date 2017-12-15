precision mediump float;

/* Texture Samples */
uniform sampler2D texture0;      // Diffuse

/* General */
varying vec3 vUV;

void main(void) {
  /* Texture Samples */
  vec3  texDiffuse = texture2D(texture0, vUV.st).rgb;

  /* Finalize */
  gl_FragColor = vec4(texDiffuse, 1.);
}