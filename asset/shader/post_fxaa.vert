precision mediump float;

attribute vec3 position;
attribute vec3 texcoord;

uniform mat4 Pmatrix;
uniform mat4 Vmatrix;

uniform vec3 transform;

uniform vec3 textureProp; //Proportions relative to FBO texture size
uniform vec2 resolution;
uniform float upscale;

varying vec2 vUV;

varying vec2 v_rgbNW;
varying vec2 v_rgbNE;
varying vec2 v_rgbSW;
varying vec2 v_rgbSE;
varying vec2 v_rgbM;

void texcoords(vec2 fragCoord, vec2 resolution,
			out vec2 v_rgbNW, out vec2 v_rgbNE,
			out vec2 v_rgbSW, out vec2 v_rgbSE,
			out vec2 v_rgbM) {
	vec2 inverseVP = 1.0 / resolution.xy;
	v_rgbNW = (fragCoord + vec2(-1.0, -1.0)) * inverseVP;
	v_rgbNE = (fragCoord + vec2(1.0, -1.0)) * inverseVP;
	v_rgbSW = (fragCoord + vec2(-1.0, 1.0)) * inverseVP;
	v_rgbSE = (fragCoord + vec2(1.0, 1.0)) * inverseVP;
	v_rgbM = vec2(fragCoord * inverseVP);
}

void main(void) {
  vec4 cPos = vec4(position+transform, 1.0);

  vUV = vec2(texcoord.s, (-1.0*texcoord.t))*textureProp.st; /* @FIXME Unknown why we need to render inverse y coords */
  vUV.t -= textureProp.z;
  vUV = vUV*upscale;

  texcoords(vUV*resolution, resolution, v_rgbNW, v_rgbNE, v_rgbSW, v_rgbSE, v_rgbM);

  gl_Position = Pmatrix*Vmatrix*cPos;
}