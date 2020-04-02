precision mediump float;

attribute vec3 position;
attribute vec3 texcoord;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;

uniform vec3 transform;

uniform vec3 textureProp[4]; //Proportions relative to FBO texture size
uniform vec2 resolution;
uniform float upscale[4];

varying vec2 vUVworld[3];
varying vec2 vUVui;
varying vec2 vUVsky;
varying vec2 vUVbloom;

void main(void) {
  vUVworld[0] = vec2(texcoord.s, (-1.0*texcoord.t))*textureProp[0].st; /* @FIXME Unknown why we need to render inverse y coords */
  vUVworld[0] = vUVworld[0]*upscale[0];
  vUVworld[0].t -= textureProp[0].z;

  vec2 pixOffset = 0.5/(resolution/upscale[0]);
  vUVworld[1] = vUVworld[0] + vec2(pixOffset.x, 0.0);
  vUVworld[2] = vUVworld[0] + vec2(0.0, pixOffset.y);

  vUVui = vec2(texcoord.s, (-1.0*texcoord.t))*textureProp[1].st; /* @FIXME Unknown why we need to render inverse y coords */
  vUVui = vUVui*upscale[1];
  vUVui.t -= textureProp[1].z;
  
  vUVsky = vec2(texcoord.s, (-1.0*texcoord.t))*textureProp[2].st; /* @FIXME Unknown why we need to render inverse y coords */
  vUVsky = vUVsky*upscale[2];
  vUVsky.t -= textureProp[2].z;

  vUVbloom = vec2(texcoord.s, (-1.0*texcoord.t))*textureProp[3].st; /* @FIXME Unknown why we need to render inverse y coords */
  vUVbloom = vUVbloom*upscale[3];
  vUVbloom.t -= textureProp[3].z;

  gl_Position = Pmatrix*Vmatrix*vec4(position,1.0);
}