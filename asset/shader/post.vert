precision mediump float;

attribute vec3 position;
attribute vec3 texcoord;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;

uniform vec3 transform;

uniform vec3 textureProp[2]; //Proportions relative to FBO texture size
uniform float upscale[2];

varying vec2 vUVworld;
varying vec2 vUVui;

void main(void) {
  vec4 cPos = vec4(position+transform, 1.0);

  vUVworld = vec2(texcoord.s, (-1.0*texcoord.t))*textureProp[0].st; /* @FIXME Unknown why we need to render inverse y coords */
  vUVworld = vUVworld*upscale[0];
  vUVworld.t -= textureProp[0].z;

  vUVui = vec2(texcoord.s, (-1.0*texcoord.t))*textureProp[1].st; /* @FIXME Unknown why we need to render inverse y coords */
  vUVui = vUVui*upscale[1];
  vUVui.t -= textureProp[1].z;

  gl_Position = Pmatrix*Vmatrix*cPos;
}